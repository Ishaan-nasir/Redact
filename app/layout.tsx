import type { Metadata } from 'next'
import { Montserrat, Orbitron } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({
    subsets: ['latin'],
    weight: ['400', '500', '600'],
    variable: '--font-montserrat'
})

const orbitron = Orbitron({
    subsets: ['latin'],
    weight: ['700', '900'],
    variable: '--font-orbitron'
})

export const metadata: Metadata = {
    title: 'Squid Game Authentication',
    description: 'Squid Game themed authentication system',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body className={`${montserrat.variable} ${orbitron.variable}`}>
                {children}
            </body>
        </html>
    )
}
