import { type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { cn } from '@/lib/utils'

interface LayoutProps {
  children: ReactNode
}

export function Layout({ children }: LayoutProps) {
  const { pathname } = useLocation()
  const isWinPage = pathname === '/jackpot' || pathname === '/win'

  return (
    <div
      className={cn(
        'relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col',
        isWinPage ? 'win-page-bg' : 'bg-lotto-bg',
      )}
    >
      <Header />
      <main id="main-content" className="flex-1 overflow-x-hidden pb-[92px]" tabIndex={-1}>
        {children}
      </main>
      <BottomNav />
    </div>
  )
}
