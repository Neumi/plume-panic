# Plume Panic

Fly a deep-sea ROV along the seafloor: collect manganese nodules, dodge science experiments, fly through shipwrecks and go deeper.

<p align="center">
  <a href="https://neumi.github.io/plume-panic/"><b>▶&nbsp;&nbsp;PLAY IN YOUR BROWSER&nbsp;&nbsp;◀</b></a><br>
  <a href="https://neumi.github.io/plume-panic/">neumi.github.io/plume-panic</a>
</p>

[![Flying into the wreck of the SONNE](docs/screenshots/wreck.jpg)](https://neumi.github.io/plume-panic/)

Nothing to install or download: open the link and play. It works on computers, tablets and phones, in any current browser (Chrome, Edge, Firefox or Safari).

## How to play

1. Open **[neumi.github.io/plume-panic](https://neumi.github.io/plume-panic/)**.
2. Pick a difficulty: **Easy**, **Medium** or **Hard**.
3. Press **Dive Dive Dive**.
4. Stay alive as long as you can. The deeper you get, the faster it goes and the more points each metre is worth.
5. When the dive ends, type your name and press **Save score** to get onto the world high-score list.

### Controls

| | Keyboard | Phone / tablet |
|---|---|---|
| Change lane | ← → | swipe left / right |
| Climb over boulders and experiments | ↑ | swipe up |
| Dive under ghost nets | ↓ | swipe down |
| Pause | P | ⏸ button |
| Sound on / off | M | 🔊 button |
| Music on / off | N | 🎵 button |
| Save score / dive again | Enter / Space | buttons |

### What's down there

- **Collect:** 🟠 manganese nodules (+10), 🧪 sample tubes (+50), 🥒 sea cucumbers (seven fill the pickle jar), and a ship's bell somewhere in every wreck.
- **Power-ups:** 🧲 magnet pulls nodules in, 🛡 shield takes one hit for you, 🚀 turbo smashes through everything.
- **Combos:** chain pickups without a break and pass obstacles closely for bonus points.
- **Watch out:** boulders (climb over), ghost nets (dive under), and black smokers, landers and moorings that block the whole lane. Sediment plumes leave you almost blind for a few seconds.
- **Towed from the ship:** the **OFOS** camera sled drifts across the lanes. The **multinet** is towed along the track right in front of you; every few seconds its nets swing back towards you, so get out of its lane.
- **Just passing by:** the AUV, a manned submersible, an anchor with a passenger, the ELEVATOR BOI, deep-sea creatures, and a lot of very important experiments. Please don't touch.
- **Wrecks:** now and then you fly straight through the hull of a sunken research ship.

| | |
|---|---|
| ![The multinet towed on the track ahead](docs/screenshots/multinet.jpg) | ![Someone riding an anchor across the track](docs/screenshots/anchor.jpg) |
| The multinet, towed right in front of you | An anchor with a passenger swings by |

### Difficulty

- **Easy:** slower, fewer obstacles, more nodules. All the sights are still there.
- **Medium:** the original game.
- **Hard:** faster from the start, speeds up sooner, more lanes blocked.

Each difficulty has its own world high-score list.

### High scores and stats

The high-score lists on the start and game-over screens are shared with everyone who plays. When one player holds several places in a row, they show as one line, for example "2–12". The **Seen** column counts the different things spotted on that dive; hover over a row to see the list.

**Your stats** (link under the list) shows your own dives: total distance, time, best runs and everything you've seen. Stats stay in your browser and aren't sent anywhere.

| | |
|---|---|
| ![Start screen with difficulty and world high scores](docs/screenshots/start.jpg) | ![End of a dive with the dive report](docs/screenshots/gameover.jpg) |
| Start: pick a difficulty and dive | After the dive: save your score, see your dive report |

<p align="center"><img src="docs/screenshots/phone.jpg" width="260" alt="Plume Panic on a phone"></p>

### Tips

- On a phone, hold it upright: that's the layout it's made for.
- If the game says it can't start, the browser has 3D graphics (WebGL) switched off or is out of memory: close other tabs and reload.
- Saved scores are public, so pick a name you're happy for others to see.

## For developers

Plume Panic is a static web page: HTML, JavaScript and [three.js](https://threejs.org/) for the 3D, with no build step. It's served by GitHub Pages straight from the `main` branch, so every push to `main` goes live within a minute or two.

To run it on your own computer, serve the folder with any static web server and open the page:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Scores you save there also go to the world list.

| File | What's in it |
|---|---|
| `index.html` | The page: layout, styles, start and game-over screens |
| `js/game.js` | The game itself |
| `js/rov.js` | The ROV model |
| `js/names.js` | Names of the ROV, ships, submersible and so on |
| `js/local.js` | Scores and stats kept in the browser |
| `js/global.js`, `js/config.js` | The shared world high-score lists (hosted on Supabase) |
| `supabase/setup.sql` | The database setup for the world lists |
| `stats.html` | The "Your stats" page |

When you change a script, raise the `?v=` number on its `<script>` tags in `index.html` and `stats.html`, so returning players' browsers load the new version.
