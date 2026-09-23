import React from 'react'
// Web-owned: the logo is served from /public instead of bundled.
import { cx } from './ui/cx'

export function Brand({ size = 26, wordmark = true, className }: { size?: number; wordmark?: boolean; className?: string }) {
  return (
    <div className={cx('flex items-center gap-2 select-none', className)}>
      <img src="/library-logo-128.png" alt="" width={size} height={size} className="rounded-[7px] shadow-glow" />
      {wordmark && <span className="font-display text-[15px] font-bold tracking-tight text-ink">Linkverse</span>}
    </div>
  )
}
