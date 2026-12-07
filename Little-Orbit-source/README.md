# Little Orbit

A responsive 3D birthday planet with your original seated kuru character, a three-colour party hat, drag-to-spin controls, idle animations, floating music notes and a complete vocal-and-ukulele birthday soundtrack.

## Run locally

Install Node.js 20 or newer, extract the ZIP, then run these commands from this folder:

```sh
node server.mjs
```

Open http://localhost:4173. No dependency installation or build is needed. Use a local server rather than opening index.html directly because the page uses JavaScript modules and loads local audio.

## Edit

- `dist/character.js`: your original character model, original clothing colours, sitting pose, birthday hat, singing squash, tap squash and idle animations.
- `reference/original-kuru.p5.js`: the unchanged original drawing function for comparison.
- `dist/world.js`: the planet, scene, click hit detection and audio playback.
- `dist/style.css`: page layout, colours and controls.
- `dist/index.html`: the minimal page markup.
- `dist/audio/birthday-ukulele.mp3`: the full birthday BGM.
- `dist/vendor/three.module.js`: the bundled Three.js renderer.
- `server.mjs`: the local preview server.

The music downloads and decodes in the background as the page opens, so pressing Play does not normally need to wait for the full MP3. A short leading-silence check preserves the first musical attack. Sound still begins only after a visitor presses Play.

The `rate` constant in world.js controls the vocal pitch and playback speed. Set it to 1 for the original recording; the default is 1.28 for a smaller, squeakier character voice. Mute keeps the musical timeline running silently and switches the character to idle activities. Pause stops the music and also switches to idle activities. The character nibbles a cookie, follows a feather, wiggles, stretches or looks around.

Drag or swipe across the scene to spin the planet. Arrow keys also rotate it when the canvas has focus. The character, its props, and the landscape rotate together when you drag or swipe the planet. Motion is reduced for visitors who enable Reduce Motion.

## Publish

Upload the contents of `dist/` to any static web host. All runtime assets are included; no API key or remote CDN is required.

## Credits

The birthday soundtrack is a real vocal-and-ukulele performance by WKG-518, released under CC0. See `dist/credits.txt` for the source and licence. The higher playback rate is applied in the browser.

Three.js is distributed under the MIT licence. See `dist/vendor/THREE-LICENSE.txt`.

The character comes from your supplied p5.js kuru() function. Its original geometry and proportions are retained through a small p5-style drawing adapter. The legs are repositioned for sitting and whole arm groups are posed; a party hat and animations are added. The original white-and-dark-purple outfit colours are unchanged. Click or tap the character to squeeze it, or focus the canvas and press Space or Enter. The planet remains draggable.
