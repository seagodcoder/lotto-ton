import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const routeTitles: Record<string, string> = {
  '/': 'Главная',
  '/balance': 'Баланс',
  '/tickets': 'Мои билеты',
  '/news': 'Новости',
  '/profile': 'Кабинет',
  '/bet': 'Сделать ставку',
  '/jackpot': 'Джекпот',
  '/win': 'Выигрыш',
  '/routers': 'Все страницы',
}

export function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    const pageTitle = routeTitles[pathname] ?? 'Страница не найдена'
    document.title = `${pageTitle} | LottoTon`
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
