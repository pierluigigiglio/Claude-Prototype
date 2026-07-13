// Background photo — baked into the repo so the prototype is self-contained
// (no longer depends on Figma's Dev Mode server on localhost:3845).
// Source: Figma export, downscaled to 2600px and saved as JPEG.
// Vite resolves this import to a hashed asset URL at build time.
import bgImage from './background.jpg'

export const BG_IMAGE = bgImage
