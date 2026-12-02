import { useState } from 'react'
import { LOGO_DARK, LOGO_LIGHT } from '../data'

// Shows the Ciftron logo image; falls back to a wordmark if the image can't load.
export default function Logo({ light = false, className = '' }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return <span className={`wordmark ${light ? 'is-light' : ''} ${className}`}>ciftron</span>
  }
  return (
    <img
      className={`logo-img ${className}`}
      src={light ? LOGO_LIGHT : LOGO_DARK}
      alt="Ciftron"
      width={light ? 548 : 124}
      height={light ? 318 : 70}
      onError={() => setFailed(true)}
    />
  )
}
