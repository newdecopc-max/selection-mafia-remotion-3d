# Selection MAFIA — Remotion + Three.js 3D Cloud Render

1080×1920 (9:16 Vertical Reels/Shorts), 30fps, 42.0s **Remotion 4 + `@remotion/three` (React Three Fiber / Three.js)** studio repository with time-synced Hindi Female Voiceover (`public/mpsc_voiceover_female.mp3`).

## Quick Cloud Render (GitHub Actions — Free)

1. Activate the workflow file at `.github/workflows/render.yml` (template included in [`workflow-template/render.yml`](./workflow-template/render.yml)):
   - On GitHub web UI: click **Add file → Create new file**, type `.github/workflows/render.yml`, paste the contents of `workflow-template/render.yml`, and click **Commit changes**.
2. Open the **Actions** tab → **Remotion + Three.js 3D Cloud Render** → **Run workflow**.
3. Download `selection-mafia-3d-video` (`selection_mafia_3d_final.mp4`) from the workflow Artifacts section.

## Local / CI Render Command

```bash
npm install
npm run render
```

Configured with `--gl=swangle` (`remotion.config.ts`) so Three.js WebGL scenes render cleanly on headless Linux cloud servers without a physical GPU.
