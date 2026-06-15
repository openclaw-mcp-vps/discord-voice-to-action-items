import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Discord Voice to Action Items',
  description: 'Convert Discord voice calls to action items automatically. Transcribe conversations and extract tasks with assignees for your remote dev team.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ea527fcd-930b-4fa5-896c-239c27591dd1"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
