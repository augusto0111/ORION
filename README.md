# SynecT — Landing Orion Fleet Control

Landing de alto impacto para presentar la plataforma de monitoreo de flotas SynecT / Orion Fleet Control.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

## Producción

```bash
npm run build
npm run preview
```

Los archivos estáticos quedan en `dist/`.

## Marca

- Dark-first, glassmorphism, acento `#FF4000`
- Tipografías: Lexend (marca), Inter (UI), JetBrains Mono (datos)

## Assets

- `public/hardware-tablet.png` — foto del terminal industrial
- `public/platform-demo.mp4` — demo en video (~100 MB). Para producción conviene comprimir:

```bash
ffmpeg -i public/platform-demo.mp4 -c:v libx264 -crf 28 -preset slow -an public/platform-demo-compressed.mp4
```

Luego renombrar o actualizar la ruta en `src/components/PlatformDemo.tsx`.
