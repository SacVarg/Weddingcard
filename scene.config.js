/* All illustration placements use the 1080 × 1920 design coordinate system. */
window.SCENE_CONFIG = {
  version: "20261213a",
  design: { width:1080, height:1920 },
  safeArea: { x:150, y:470, w:780, h:970 },
  INTRO_TIMING: { crest:0, pullback:900, gardenRise:2100, ambient:4200, butterflies:5200, heart:9800, pan:11900, couple:15100, roomOne:18800, total:18800 },
  assets: [
    { id:"arch", src:"assets/scene/arch.svg", x:0, y:0, w:1080, anchor:"top-left", z:1 },
    { id:"pillar-left", src:"assets/scene/pillar.svg", x:0, y:960, w:1080, anchor:"center", z:4 },
    { id:"pillar-right", src:"assets/scene/pillar.svg", x:1080, y:960, w:1080, anchor:"center", z:4 },
    { id:"fern", src:"assets/scene/fern.svg", x:740, y:-15, w:245, anchor:"top-left", z:3 },
    { id:"flower-left", src:"assets/scene/flower-spikes.svg", x:-60, y:1000, w:300, anchor:"top-left", z:5 },
    { id:"flower-right", src:"assets/scene/flower-spikes.svg", x:850, y:1000, w:285, anchor:"top-left", z:5 },
    { id:"parrot", src:"assets/scene/parrot.svg", x:65, y:980, w:170, anchor:"center", z:7 },
    { id:"cactus-banana", src:"assets/scene/cactus-banana.svg", x:625, y:1070, w:360, anchor:"top-left", z:4 },
    { id:"bushes", src:"assets/scene/bushes.svg", x:-70, y:1160, w:1220, anchor:"top-left", z:8 },
    { id:"balustrade", src:"assets/scene/balustrade.svg", x:-30, y:1480, w:1140, anchor:"top-left", z:9 },
    { id:"water", src:"assets/scene/water-strip.svg", x:-40, y:1720, w:1160, anchor:"top-left", z:2 },
    { id:"foliage-left", src:"assets/scene/foliage-left.svg", x:-170, y:1035, w:490, anchor:"top-left", z:11 },
    { id:"foliage-right", src:"assets/scene/foliage-right.svg", x:760, y:1030, w:500, anchor:"top-left", z:11 },
    { id:"lotus", src:"assets/scene/lotus-leaves.svg", x:700, y:1620, w:490, anchor:"top-left", z:10 },
    { id:"peacock", src:"assets/scene/peacock.svg", x:25, y:1500, w:420, anchor:"bottom-left", z:12 },
    { id:"couple", src:"assets/scene/couple.svg", x:540, y:1650, w:320, anchor:"bottom-center", z:13 },
    { id:"butterfly-perched", src:"assets/scene/butterfly.svg", x:175, y:1200, w:70, anchor:"center", z:14 },
    { id:"butterfly-closing-left", src:"assets/scene/butterfly.svg", x:175, y:1200, w:56, anchor:"center", z:14 },
    { id:"butterfly-closing-right", src:"assets/scene/butterfly.svg", x:900, y:1180, w:60, anchor:"center", z:14 },
    { id:"crest", src:"assets/scene/crest.svg", x:80, y:155, w:920, anchor:"top-left", z:20 }
  ],
  roomPalette: ["cream","peach","cream","peach","cream","peach","cream","peach"]
};
