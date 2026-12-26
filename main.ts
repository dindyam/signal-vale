// Signal Vale entry harness. Node 22, standard library only, no network.
// Copies game/ and screenshots/ to the output directory and writes dossier.json.
// Deterministic: sorted file lists, fixed dossier text, no timestamps.
import { cpSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
for (const dir of ["game", "screenshots"]) {
  cpSync(dir, join(out, dir), { recursive: true });
}
const gameFiles = readdirSync(join(out, "game")).sort();
const screenshots = readdirSync(join(out, "screenshots")).sort();
const dossier = {
  title: "Signal Vale",
  summary:
    "Cross a 3400x1500 open vale on foot or by cart. Follow the dashed route along the road, cross the river bridge, light five numbered beacons past the Old Mill, Stone Arch, Lake Town and Watchtower, then reach the east gate. Minimap always on, full map on M, lantern aimed with the mouse.",
  controls: [
    "WASD or arrow keys move",
    "Click to move toward a point",
    "Mouse aims the lantern cone",
    "Shift runs",
    "E enters or exits the cart beside it",
    "M opens or closes the full map",
  ],
  world: {
    width: 3400,
    height: 1500,
    landmarks: ["Old Mill", "Stone Arch", "Lake Town", "Watchtower"],
    beacons: 5,
    vehicle: "cart, faster than running, crosses the river bridge",
    task: "Light 5 beacons in any order reached, then enter the east gate to win",
  },
  files: gameFiles,
  screenshots,
};
writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2) + "\n");
console.log("Signal Vale dossier written:", gameFiles.length, "game files,", screenshots.length, "screenshots");
