// Brand logo — baked into the repo so the prototype is self-contained
// (no longer depends on Figma's Dev Mode server on localhost:3845).
// Source: Figma "image 45" export, downscaled to 512px, transparent PNG.
import logoPng from '../assets/logo.png'

export default function Logo({ size = 24 }) {
  return (
    <img
      src={logoPng}
      alt=""
      width={size}
      height={size}
      style={{ width: size, height: size, objectFit: 'contain', display: 'block' }}
    />
  )
}
