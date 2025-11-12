import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Talent Tensor',
  description: 'A community of professionals shaping the future of AI',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="https://framerusercontent.com/images/isjt4JAYy2dbXTKi6T20HZGRCxk.png" media="(prefers-color-scheme: light)" />
        <link rel="icon" href="https://framerusercontent.com/images/41t0QLDEQYrssv1e3RjgKR11g.png" media="(prefers-color-scheme: dark)" />
        <link rel="apple-touch-icon" href="https://framerusercontent.com/images/41t0QLDEQYrssv1e3RjgKR11g.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400;1,700&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
