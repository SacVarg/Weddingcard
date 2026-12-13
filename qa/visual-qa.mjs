import { chromium } from 'playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const base = 'https://sacvarg.github.io/Weddingcard/';
const viewports = [
  { width: 360, height: 740 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 1440, height: 900 },
];
const rooms = ['hero', 'blessing', 'events', 'countdown', 'venues', 'gallery', 'live', 'closing'];
const out = 'qa-output';
await fs.mkdir(out, { recursive: true });
const report = { base, startedAt: new Date().toISOString(), viewports: [], failures: [], consoleErrors: [], failedRequests: [] };
const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1, reducedMotion: 'reduce', acceptDownloads: true });
    const page = await context.newPage();
    page.on('console', msg => { if (msg.type() === 'error') report.consoleErrors.push({ viewport, text: msg.text() }); });
    page.on('pageerror', error => report.consoleErrors.push({ viewport, pageError: String(error) }));
    page.on('requestfailed', req => report.failedRequests.push({ viewport, url: req.url(), error: req.failure()?.errorText }));
    const dir = path.join(out, `${viewport.width}x${viewport.height}`);
    await fs.mkdir(dir, { recursive: true });
    const checks = { viewport, screenshots: [], rooms: {}, interactions: {} };
    try {
      const response = await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 });
      if (!response || response.status() !== 200) throw new Error(`Landing returned HTTP ${response?.status()}`);
      await page.waitForSelector('#stage #landing .landing-crest');
      await page.evaluate(() => document.fonts.ready);
      await page.waitForFunction(() => {
        const img = document.querySelector('.landing-crest');
        const assets = [...document.querySelectorAll('.scene-layer-room.is-nearby .scene-asset img[src]')];
        return img?.complete && img.naturalWidth > 0 && assets.length > 0 && assets.every(x => x.complete && x.naturalWidth > 0);
      });
      await page.waitForSelector('#scene-loader', { state: 'detached', timeout: 10000 });
      const stageInfo = await page.locator('#stage').evaluate(el => {
        const r = el.getBoundingClientRect();
        return { x:r.x, y:r.y, width:r.width, height:r.height, scale:getComputedStyle(el).transform };
      });
      checks.stage = stageInfo;
      const geometry = await page.evaluate(() => {
        const roots = [...document.querySelectorAll('.scene-layer-room[data-layer-room="0"]')];
        return window.SCENE_CONFIG.assets.map(a => {
          const assetRoom = ['couple','butterfly-perched'].includes(a.id) ? [...document.querySelectorAll('.scene-layer-room[data-layer-room="1"]')] : ['butterfly-closing-left','butterfly-closing-right'].includes(a.id) ? [...document.querySelectorAll('.scene-layer-room[data-layer-room="8"]')] : roots;
          const box = a.id === 'crest' ? document.querySelector('.landing-crest-group') : assetRoom.flatMap(root => [...root.querySelectorAll('.scene-asset')]).find(node => node.dataset.id === a.id);
          const img = box?.querySelector('img');
          if (!img?.naturalWidth) return { id:a.id, deferred:true };
          const h = img.naturalHeight * (a.w / img.naturalWidth);
          let x = a.x, y = a.y;
          if (a.anchor === 'bottom-left' || a.anchor === 'bottom-center') y -= h;
          if (a.anchor === 'bottom-center' || a.anchor === 'center') x -= a.w / 2;
          if (a.anchor === 'center') y -= h / 2;
          return { id:a.id, expected:{x,y,w:a.w,h}, actual:{x:box?.offsetLeft,y:box?.offsetTop,w:box?.offsetWidth,h:img?.getBoundingClientRect().height / (parseFloat(getComputedStyle(document.querySelector('#stage')).getPropertyValue('--stage-scale')) || 1)} };
        });
      });
      checks.assetGeometry = geometry;
      for (const item of geometry) if (!item.deferred && ((!item.actual.x && item.actual.x !== 0) || Math.abs(item.expected.x-item.actual.x)>1 || Math.abs(item.expected.y-item.actual.y)>1 || Math.abs(item.expected.w-item.actual.w)>1)) throw new Error('SVG anchor placement mismatch: ' + JSON.stringify(item));
      if (await page.locator('.room-world').count() !== 9) throw new Error('Expected exactly 9 stage worlds (landing + 8 rooms)');
      const parallax = await page.locator('.scene-layer-track').evaluateAll(nodes => nodes.map(el => Number(el.dataset.factor)).sort((a,b)=>a-b));
      if (JSON.stringify(parallax) !== JSON.stringify([0.8,1,1,1.2,1.4,1.4,1.4])) throw new Error('Parallax tracks do not match configured camera speeds');
      checks.parallax = parallax;
      if (await page.locator('.site-header,.hero,.event-card,.venue-card,.family-card,.glass,.transition-wipe').count()) throw new Error('Legacy stacked layout selectors remain in the rendered DOM');
      if (await page.locator('body').evaluate(el => getComputedStyle(el).overflowY) !== 'hidden') throw new Error('Page body is not fixed/overflow-hidden');
      await page.screenshot({ path: path.join(dir, 'landing.png'), animations: 'disabled' });
      checks.screenshots.push('landing.png');
      await page.locator('.landing-open').click();
      await page.waitForFunction(() => document.querySelector('#stage')?.classList.contains('is-open') && document.querySelector('[data-room="hero"]')?.closest('.room-world')?.getAttribute('aria-hidden') === 'false', undefined, { timeout: 5000 });
      const firstOpen = await page.evaluate(() => ({ hash:location.hash, landingDisplay:getComputedStyle(document.querySelector('#landing')).display, stageOpen:document.querySelector('#stage').classList.contains('is-open'), heroHidden:document.querySelector('[data-room="hero"]').closest('.room-world').getAttribute('aria-hidden') }));
      if (!firstOpen.stageOpen || firstOpen.heroHidden !== 'false' || firstOpen.landingDisplay !== 'none') throw new Error('Landing tap did not reveal the arch/hero room: ' + JSON.stringify(firstOpen));
      checks.interactions.firstTapOpensHero = firstOpen;
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.mouse.move(viewport.width/2, viewport.height/2);
      await page.mouse.wheel(0, 180);
      await page.waitForFunction(() => document.querySelector('#stage')?.classList.contains('is-open') && document.querySelector('[data-room="hero"]')?.closest('.room-world')?.getAttribute('aria-hidden') === 'false', undefined, { timeout: 5000 });
      checks.interactions.landingWheelOpensHero = true;
      await page.goto(base, { waitUntil: 'domcontentloaded' });

      for (const room of rooms) {
        const responseRoom = await page.goto(base + '#' + room, { waitUntil: 'domcontentloaded', timeout: 60000 });
        if (responseRoom && responseRoom.status() !== 200) throw new Error(`#${room} navigation returned HTTP ${responseRoom.status()}`);
        await page.waitForFunction(expected => {
          const stage = document.querySelector('#stage');
          const active = document.querySelector(`[data-room="${expected}"]`);
          const world = active?.closest('.room-world');
          return stage?.classList.contains('is-open') && active?.getAttribute('aria-label') && world?.getAttribute('aria-hidden') === 'false';
        }, room);
        await page.waitForTimeout(80);
        const data = await page.evaluate(expected => {
          const safe = document.querySelector(`[data-room="${expected}"]`);
          const world = safe?.closest('.room-world');
          const content = safe?.querySelector('.room-content');
          const sr = safe?.getBoundingClientRect(), cr = content?.getBoundingClientRect();
          return {
            active: world?.getAttribute('aria-hidden') === 'false',
            inert: world?.inert === false,
            text: safe?.innerText?.trim() || '',
            safe: sr ? {x:sr.x,y:sr.y,width:sr.width,height:sr.height,scrollHeight:safe.scrollHeight,clientHeight:safe.clientHeight,scrollWidth:safe.scrollWidth,clientWidth:safe.clientWidth} : null,
            content: cr ? {x:cr.x,y:cr.y,width:cr.width,height:cr.height} : null,
            visibleRoomCount: [...document.querySelectorAll('.room-world')].filter(x=>x.getAttribute('aria-hidden')==='false').length,
            assetsMissing: [...document.querySelectorAll('.scene-layer-room[data-layer-room="' + world?.dataset.worldRoom + '"] .scene-asset img')].filter(x=>!x.complete || !x.naturalWidth).map(x=>x.src)
          };
        }, room);
        if (!data.active || !data.inert || data.visibleRoomCount !== 1) throw new Error(`Room ${room} accessibility/active-room state failed: ${JSON.stringify(data)}`);
        if (!data.text) throw new Error(`Room ${room} has no readable content`);
        if (data.safe && data.safe.scrollWidth > data.safe.clientWidth + 2) throw new Error(`Room ${room} has horizontal content overflow`);
        if (data.assetsMissing.length) throw new Error(`Room ${room} has missing SVGs: ${data.assetsMissing.join(', ')}`);
        checks.rooms[room] = data;
        const name = `room-${room}.png`;
        await page.screenshot({ path: path.join(dir, name), animations: 'disabled' });
        checks.screenshots.push(name);
      }

      // Event carousel: only one event is rendered at a time.
      await page.goto(base + '#events', { waitUntil: 'domcontentloaded' });
      const firstEvent = await page.locator('#event-slide').innerText();
      await page.getByRole('button', { name: 'Next celebration' }).click();
      const secondEvent = await page.locator('#event-slide').innerText();
      if (firstEvent === secondEvent) throw new Error('Event carousel did not advance');
      checks.interactions.eventCarousel = { first: firstEvent, second: secondEvent };
      await page.goto(base + '#hero', { waitUntil: 'domcontentloaded' });
      if (await page.locator('.scene-layer-room[data-layer-room="1"] [data-id="butterfly-perched"]').count() !== 1) throw new Error('Hero butterfly did not settle on the flower spike');
      await page.goto(base + '#closing', { waitUntil: 'domcontentloaded' });
      if (await page.locator('.scene-layer-room[data-layer-room="8"] [data-id^="butterfly-closing"]').count() !== 2) throw new Error('Closing butterflies did not settle into the garden');
      checks.interactions.butterflies = 'hero and closing butterflies present';

      // Venue carousel and generated QR code.
      await page.goto(base + '#venues', { waitUntil: 'domcontentloaded' });
      await page.getByRole('button', { name: 'Next venue' }).click();
      await page.waitForTimeout(100);
      if (!(await page.locator('#venue-qr canvas,#venue-qr img').count())) throw new Error('Venue QR code was not generated');
      checks.interactions.venueCarousel = { venue: await page.locator('#venue-slide').innerText(), qr: true };

      // Countdown and calendar file.
      await page.goto(base + '#countdown', { waitUntil: 'domcontentloaded' });
      const digits = await page.locator('#days,#hours,#minutes,#seconds').allTextContents();
      if (digits.length !== 4 || digits.some(x => !/^[0-9]+$/.test(x))) throw new Error('Countdown did not render four numeric units');
      const downloadPromise = page.waitForEvent('download');
      await page.getByRole('button', { name: /Add to Calendar/ }).click();
      const download = await downloadPromise;
      checks.interactions.countdown = digits;
      checks.interactions.calendar = download.suggestedFilename();

      // Gallery overlay opens and closes.
      await page.goto(base + '#gallery', { waitUntil: 'domcontentloaded' });
      await page.getByRole('button', { name: 'Open photo gallery' }).click();
      if (!(await page.locator('#gallery-overlay.is-visible').count())) throw new Error('Gallery overlay did not open');
      const galleryBox = await page.locator('#gallery-overlay').boundingBox();
      const viewportSize = page.viewportSize();
      if (!galleryBox || Math.abs(galleryBox.width - viewportSize.width) > 1 || Math.abs(galleryBox.height - viewportSize.height) > 1) throw new Error('Gallery overlay does not cover the full viewport');
      await page.getByRole('button', { name: 'Close gallery' }).click();
      if (await page.locator('#gallery-overlay.is-visible').count()) throw new Error('Gallery overlay did not close');
      checks.interactions.gallery = 'open/close passed';

      // Debug overlay must use the same intrinsic bounds as the stage assets.
      await page.goto(base + '?debug=1#hero', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.querySelector('#debug-layer')?.dataset.ready === 'true', undefined, { timeout: 15000 });
      await page.screenshot({ path: path.join(dir, 'debug-hero.png'), animations: 'disabled' });
      checks.screenshots.push('debug-hero.png');

      // Hash refresh and browser back/forward support.
      await page.goto(base + '#blessing', { waitUntil: 'domcontentloaded' });
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => location.hash === '#blessing' && document.querySelector('[data-room="blessing"][aria-hidden="false"]')?.closest('.room-world')?.getAttribute('aria-hidden') === 'false', undefined, { timeout: 8000 });
      const restored = await page.evaluate(() => ({ hash:location.hash, stageOpen:document.querySelector('#stage')?.classList.contains('is-open'), roomHidden:document.querySelector('[data-room="blessing"]')?.closest('.room-world')?.getAttribute('aria-hidden'), pending:document.querySelector('[data-room="blessing"]')?.className }));
      if (!restored.stageOpen || restored.roomHidden !== 'false') throw new Error('Hard refresh with #blessing did not restore the correct room: ' + JSON.stringify(restored));
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.reload({ waitUntil: 'domcontentloaded' });
      if (await page.locator('#landing:visible').count() !== 1) throw new Error('Hard refresh without a hash did not restore landing');
      checks.interactions.refresh = 'hash and no-hash refresh passed';
      await page.goto(base + '#blessing', { waitUntil: 'domcontentloaded' });
      await page.goto(base + '#events', { waitUntil: 'domcontentloaded' });
      await page.goBack();
      await page.waitForFunction(() => location.hash === '#blessing' && document.querySelector('[data-world-room="2"]')?.getAttribute('aria-hidden') === 'false');
      await page.goForward();
      await page.waitForFunction(() => location.hash === '#events' && document.querySelector('[data-world-room="3"]')?.getAttribute('aria-hidden') === 'false');
      checks.interactions.browserHistory = 'back/forward passed';

      await page.goto(base + '#blessing', { waitUntil: 'domcontentloaded' });
      const safeBox = page.locator('[data-room="blessing"]');
      const safeMetrics = await safeBox.evaluate(el => ({ overflow:el.scrollHeight>el.clientHeight+2, height:el.scrollHeight, viewport:el.clientHeight }));
      if (safeMetrics.overflow) {
        const bounds = await safeBox.boundingBox();
        await page.mouse.move(bounds.x+bounds.width/2, bounds.y+bounds.height/2);
        await page.mouse.wheel(0, 180);
        await page.waitForTimeout(150);
        const scrollTop = await safeBox.evaluate(el => el.scrollTop);
        if (scrollTop <= 0 || new URL(page.url()).hash !== '#blessing') throw new Error('Room safe-area wheel scrolling did not work before room navigation');
        checks.interactions.safeAreaScroll = { ...safeMetrics, scrollTop };
      } else checks.interactions.safeAreaScroll = { ...safeMetrics, note:'content fits without internal scrolling' };

      // Enter and Space open the landing experience; reduced motion skips the long choreography.
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.keyboard.press('Enter');
      await page.waitForTimeout(300);
      if (await page.locator('[data-room="hero"][aria-hidden="false"]').count() !== 1) throw new Error('Enter did not open the landing screen into R1');
      checks.interactions.keyboardOpen = 'Enter passed';
      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.keyboard.press('Space');
      await page.waitForTimeout(300);
      if (await page.locator('[data-room="hero"][aria-hidden="false"]').count() !== 1) throw new Error('Space did not open the landing screen into R1');
      checks.interactions.keyboardSpace = 'Space passed';
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(1500);
      if (await page.locator('[data-room="blessing"][aria-hidden="false"]').count() !== 1) throw new Error('ArrowDown did not navigate to the next room');
      checks.interactions.verticalKeyboard = 'ArrowDown passed';

      await page.goto(base, { waitUntil: 'domcontentloaded' });
      await page.locator('#landing').click({ position: { x: 8, y: 8 } });
      await page.waitForFunction(() => document.querySelector('[data-room="hero"][aria-hidden="false"]') && document.querySelector('#stage')?.classList.contains('is-open'));
      if (new URL(page.url()).hash !== '#hero') throw new Error('Opening the landing screen did not set #hero');
      checks.interactions.opening = 'tap opens the hero immediately without a blank intro interval';
    } catch (error) {
      checks.error = String(error?.stack || error);
      report.failures.push({ viewport, error: checks.error });
      await page.screenshot({ path: path.join(dir, 'failure.png'), fullPage: true }).catch(() => {});
    }
    report.viewports.push(checks);
    await context.close();
  }
} finally {
  report.finishedAt = new Date().toISOString();
  report.consoleErrors = report.consoleErrors;
  await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
  await browser.close();
}
console.log(JSON.stringify({ failures: report.failures, consoleErrors: report.consoleErrors, failedRequests: report.failedRequests, output: out }, null, 2));
if (report.failures.length) process.exitCode = 1;
