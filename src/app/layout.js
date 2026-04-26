import './globals.css'

export const metadata = {
  title: 'Accredian Enterprise – Next-Gen Expertise For Your Enterprise',
  description: 'Deliver High-Performance Training to your Enterprise workforce with Accredian.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
