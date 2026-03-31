import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Sidebar } from '@/components/Sidebar'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AI Copilot Nexus',
  description: 'Premium AI Engineering Assistant focusing on System Architecture and Log Diagnostics.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen text-zinc-100 bg-[#09090b] flex overflow-hidden selection:bg-violet-500/30`}>
        {/* Animated Background Mesh */}
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-violet-600/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
        </div>
        
        <Sidebar />
        
        <main className="flex-1 overflow-y-auto relative h-full flex flex-col">
          {children}
        </main>
      </body>
    </html>
  )
}
