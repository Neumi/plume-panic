// The names in the game. This is the public edition: the research ships have their real names,
// everything else is made up.
// js/names-crew.js, when it is there, is loaded after this file and replaces them for
// the crew version; it is kept out of the published repository (.gitignore).
window.DeepRun = window.DeepRun || {};
(() => {
const W = 0xf2f0ea; // ship white
DeepRun.NAMES = {
  edition: "public",
  rov: "BUBBLE 6000", // the ROV you fly
  institute: "BUBBLELAB", // on the AUV and the developer's shirt, in radio calls
  sub: "PEEKABOO", // the manned submersible with one big window
  auv: "Glimmer", // the AUV that photographs the seafloor
  laptop: "laptop", // what the developer carries
  runner: { shirt: 0x2e8b57, text: "</>", cap: 0x1b1b1b, curls: false, laptop: 0x5a5f66, logo: false },
  // the research fleet, one of them as a wreck: length (m), colours, lettering, home port,
  // icon in the dive report; POLARSTERN has a helicopter deck, SONNE big lettering and the flag on her side.
  // formerly: the made-up name the ship had before (older saved runs still use it)
  fleet: [
    { name: "SONNE", formerly: "MONDSCHEIN", len: 116, hull: 0x1b1b1d, house: 0xb8221a, funnel: 0xb8221a, band: 0x1b1b1d, crane: 0xb8221a, big: "SCIENCE", port: "EMDEN", icon: "☀️", flag: true },
    { name: "POLARSTERN", formerly: "NORDLICHT", len: 118, hull: 0xb3261e, house: W, funnel: W, band: 0xb3261e, crane: 0xf2b705, port: "BREMERHAVEN", helideck: true, icon: "⭐" },
    { name: "METEOR", formerly: "KOMET", len: 98, hull: 0x1c3360, house: W, funnel: 0x1c3360, band: W, crane: 0xf2b705, port: "HAMBURG", icon: "☄️" },
    { name: "MARIA S. MERIAN", formerly: "LOTTE SEEFELD", len: 95, hull: 0x22365e, house: W, funnel: W, band: 0x22365e, crane: 0xf2b705, port: "ROSTOCK", icon: "🦋" },
    { name: "ALKOR", formerly: "VEGA", len: 55, hull: 0x24498a, house: W, funnel: W, band: 0x24498a, crane: 0xf2b705, port: "KIEL", icon: "✨" },
    { name: "HEINCKE", formerly: "HERING", len: 55, hull: 0x2b5592, house: W, funnel: W, band: 0x2b5592, crane: 0xf2b705, port: "HELGOLAND", icon: "🐟" },
  ],
};
})();
