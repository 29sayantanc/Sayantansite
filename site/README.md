# sayantan.site

One page that runs from morning to night: work by day, builds in the evening.
Next.js, React and plain CSS. Vercel deploys this folder from `master`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run resume   # rebuilds public/Sayantan_Chatterjee_CV.pdf (needs Google Chrome)
```

## Where things live

- `src/content.ts`: every job, date and description. The page and the resume both read from it, so edit it once, then run `npm run resume`.
- `scripts/resume.mts`: resume layout, plus the parts only the resume shows (phone, competencies, education).
- `src/components/LinePortrait.tsx`: the portrait drawn in lines. It reads `public/media/portrait.webp`, which packs the photo and its depth map.
- `src/components/Key.tsx`: the F8 key. It plays `public/voice/sayantan.mp3`; caption timings are in `src/content.ts`.
- `src/components/Dusk.tsx`: the sunset.

The typeface is [Anek](https://github.com/EkType/Anek) by Ek Type, under the SIL Open Font License (`src/fonts/OFL.txt`).
