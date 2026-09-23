'use client'

import dynamic from 'next/dynamic'

// The library reads localStorage, window size and the browser session during
// its first render, so it only ever renders in the browser.
const LibraryRoot = dynamic(() => import('./LibraryRoot'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen w-full bg-bg" aria-busy="true">
      <div className="w-6 h-6 rounded-full border-2 border-line-strong border-t-accent animate-spin" />
    </div>
  ),
})

export function LibraryClient() {
  return <LibraryRoot />
}
