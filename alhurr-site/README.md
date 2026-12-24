# Alhurr Intelligent Systems — website design options

Static site, no build step. Each design lives in its own folder:

| Path | Design |
|---|---|
| /dark/ | Dark — Midnight navy with a 3D point-globe hero, orbit ring and company tabs. |
| /darkplus/ | Dark Plus — The Dark design with the Light design's hover-to-unfold capabilities and stacking company cards. |
| /light/ | Light — Lavender-white with rolling 3D dunes, unfolding capability panels and stacking company cards. |
| /aqua/ | Aqua — Gulf Aqua hero with a live 3D company network, flip cards and expanding rows. |
| /showcase/ | Showcase — Electric Violet with a 3D cube, full solutions explorer and 3D layer stack. |
| /studio/ | Studio — Product-launch bento with a carved 3D falcon and live mini-animations per capability. |
| /vibrant/ | Vibrant — Particle falcon that morphs into globe, ring and wave, with a 3D coverflow carousel. |
| /lively/ | Lively — Bright and playful: 3D ribbons, glossy orbs, orbiting sector planets. |
| /render/ | Render — Photoreal 3D: glossy extruded falcon, exploded AI chip, network, lit city, delivery path and connected globe. |
| /journey/ | Journey — Scroll-travel 3D: a paper plane leads the camera through six clay-built stops at dusk, each assembling as you arrive. |
| /ascent/ | Ascent — Light scroll-travel 3D: the camera circles up a white tower through morning clouds, one floating platform per section. |
| /corniche/ | Corniche — Light, ultra-smooth scroll-travel 3D: glide along pearl dunes and turquoise lagoons past six island stops, the 3D always on the right. |
| /cirrus/ | Cirrus — Glide above a sea of 3D clouds past floating islands with realistic glossy and metal finishes — with a Day, Sunset and Night theme switch. |
| /nimbus/ | Nimbus — Cirrus refined: finely rounded, realistic satin objects with smooth edges, softer shadows and the gentlest transitions — with a Day, Sunset and Night switch. |

## Deploy to Vercel
Put these files at the **top level** of the repository (so `index.html` and `vercel.json` sit in the root),
or set Vercel's *Root Directory* to the folder that contains them.

- **Vercel CLI:** in this folder run `npx vercel`, then `npx vercel --prod` to publish.
- **GitHub:** push to a repository, then on vercel.com choose *Add New → Project*, import it, set *Framework Preset* to **Other**, leave the build command empty and deploy.

Pages use Preact (MIT, see vendor/PREACT-LICENSE.txt) and the Alexandria and JetBrains Mono fonts from Google Fonts.
