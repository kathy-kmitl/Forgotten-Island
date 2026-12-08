# Forgotten Island

A browser-based 3D third-person psychological mystery adventure prototype.

## Run locally
Because the project uses ES modules and imports Three.js from a CDN, open it through a local web server rather than double-clicking `index.html`.

### Python
```bash
python -m http.server 8000
```
Then open http://localhost:8000

### VS Code
Use the Live Server extension and open `index.html`.

## Publish
### GitHub Pages
1. Upload the project files to a GitHub repository.
2. In Settings → Pages, select the branch and root folder.
3. Wait for the Pages URL to become available.

### itch.io
1. Zip the contents of this folder (keep `index.html` at the zip root).
2. Create a new project on itch.io.
3. Set the project type to HTML and enable “This file will be played in the browser”.
4. Upload the ZIP.

## Controls
- WASD / Arrow keys: move
- Shift: run
- Drag mouse / drag on the game view: rotate camera (drag upward to look upward)
- E: interact
- Esc: pause
- Touch devices: on-screen joystick, tap a visible nearby memory object to interact, or use the on-screen E button
- The game layout adapts to portrait and landscape screen sizes; device-specific verification should still be performed on the target browsers.

## Save data
Progress is saved locally in the browser using localStorage. The same browser and device can resume the game. Clearing browser data or using a different browser/device will not carry the save over. Cloud save is not included in this prototype.

## Credits
Kittiya Asaisart, Thanathon Prayoonpranich

## Originality and third-party assets
The island environment, character silhouette, landmarks, interaction markers, and result-card illustration are built from original procedural geometry and code in this project. No third-party game characters, maps, music, logos, or extracted game assets are included.

The project loads Three.js from jsDelivr and the Manrope / IBM Plex Sans Thai fonts from Google Fonts at runtime. These are third-party dependencies and remain subject to their respective licenses and service terms. For an offline or fully self-hosted release, vendor reviewed copies of the library and fonts and retain their license notices. No music or sound effects are bundled.

## Notes
This is a playable prototype / vertical slice. The 12 narrative interactions are authored, with branching choice flags and hidden trait scoring. Some scenes are represented by original procedural 3D landmarks rather than bespoke animated character cinematics. A production release should add original audio, accessibility options, performance testing on target mobile devices, and broader playtesting of quiz balance and endings.
