# Forgotten Island - Web Game

A responsive browser-first 3D mystery adventure built with HTML, CSS, JavaScript and Three.js.

## Website
https://kt-tech4.github.io/Forgotten-Island/

## Run locally
Because the game loads assets and JavaScript modules through browser requests, serve this folder over HTTP:

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Controls
- Desktop: W/A/S/D or arrow keys to move; E / Enter to interact; drag the scene to orbit the camera; Esc to pause.
- Touch: left virtual joystick to move; drag the scene to orbit; tap a nearby object or use the Explore button.

## Included
- Four chapter environments and 12 narrative choice events.
- Female and male low-poly character rigs, selected before play.
- Seven personality endings with landscape/portrait art switching.
- Chapter-specific looping BGM with cross-fade; chapter 0 is used on menu, character select, result and credits.
- Local browser save/continue, memory journal, share URL and downloadable result card.
- Responsive desktop/tablet/mobile layouts.

## Credits
Kittiya Asaisart  
Thanathon Prayoonpranich

## Notes
Three.js is loaded from a CDN, so an internet connection is required unless the library is self-hosted. Player progress is stored in localStorage on the current browser/device. The included source assets are preserved in their supplied folders.
