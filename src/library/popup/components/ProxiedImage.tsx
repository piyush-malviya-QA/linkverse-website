import React, { useEffect, useState } from 'react'

// Web-owned. The extension retries blocked images through its service worker;
// the website has no image proxy, so a hotlink-blocked image falls back to the
// caller's placeholder via onError. no-referrer avoids most hotlink checks.
interface Props {
  src: string
  alt: string
  className?: string
  onError?: () => void
}

export function ProxiedImage({ src, alt, className = '', onError }: Props) {
  const [failed, setFailed] = useState(false)
  useEffect(() => { setFailed(false) }, [src])

  if (!src || failed) return <span className={`block ${className}`} aria-hidden />

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`block ${className}`}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => { setFailed(true); onError?.() }}
    />
  )
}
