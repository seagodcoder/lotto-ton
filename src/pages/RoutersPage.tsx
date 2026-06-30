import { Link } from 'react-router-dom'
import { PageTitle } from '@/components/typography'

const routes = [
  { path: '/', label: 'Главная' },
  { path: '/balance', label: 'Баланс' },
  { path: '/tickets', label: 'Мои билеты' },
  { path: '/news', label: 'Новости' },
  { path: '/profile', label: 'Кабинет' },
  { path: '/bet', label: 'Сделать ставку' },
  { path: '/jackpot', label: 'Джекпот' },
  { path: '/win', label: 'Выигрыш' },
  { path: '/routers', label: 'Все маршруты' },
] as const

export function RoutersPage() {
  return (
    <div className="pb-8">
      <PageTitle>Все страницы</PageTitle>

      <nav className="mx-4 overflow-hidden rounded-[20px] border border-[#4a2d8a]/50 bg-[#1a0b3b]/70">
        {routes.map((route) => (
          <Link
            key={route.path}
            to={route.path}
            className="flex items-center justify-between border-b border-[#4a2d8a]/35 px-4 py-4 text-[14px] text-white transition-colors last:border-b-0 hover:bg-white/5 active:bg-white/10"
          >
            <span className="font-medium">{route.label}</span>
            <span className="flex items-center gap-3">
              <code className="text-[12px] text-lotto-lavender/65">{route.path}</code>
              <span aria-hidden="true" className="text-lotto-lavender/75">
                →
              </span>
            </span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
