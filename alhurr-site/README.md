# Alhurr Intelligent Systems — website design options

Static site, no build step. Each design lives in its own folder:

| Path | Design |
|---|---|
| /dark/ | Dark — Midnight navy with a 3D point-globe hero, orbit ring and company tabs. |
| /light/ | Light — Lavender-white with rolling 3D dunes, unfolding capability panels and stacking company cards. |
| /aqua/ | Aqua — Gulf Aqua hero with a live 3D company network, flip cards and expanding rows. |
| /showcase/ | Showcase — Electric Violet with a 3D cube, full solutions explorer and 3D layer stack. |
| /studio/ | Studio — Product-launch bento with a carved 3D falcon and live mini-animations per capability. |
| /vibrant/ | Vibrant — Particle falcon that morphs into globe, ring and wave, with a 3D coverflow carousel. |
| /lively/ | Lively — Bright and playful: 3D ribbons, glossy orbs, orbiting sector planets. |

## Deploy to Vercel
- **Vercel CLI:** in this folder run `npx vercel` (first time) and `npx vercel --prod` to publish.
- **GitHub:** push this folder to a repository, then on vercel.com choose *Add New → Project*, import the repository, set *Framework Preset* to **Other**, leave the build command empty and deploy.

Pages use Preact (MIT, see vendor/PREACT-LICENSE.txt) and the Alexandria font from Google Fonts.
