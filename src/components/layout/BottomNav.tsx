import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import walletIcon from '@/assets/menu-icons/wallet-icon.png'
import ticketIcon from '@/assets/menu-icons/ticket-icon.png'
import wheelIcon from '@/assets/menu-icons/footer-icon.png'
import newsIcon from '@/assets/menu-icons/news-icon.png'
import accountIcon from '@/assets/menu-icons/account-icon.png'

const leftNavItems = [
  { to: '/balance', label: 'Баланс', icon: walletIcon },
  { to: '/tickets', label: 'Мои билеты', icon: ticketIcon },
] as const

const rightNavItems = [
  { to: '/news', label: 'Новости', icon: newsIcon },
  { to: '/profile', label: 'Кабинет', icon: accountIcon },
] as const

function NavItem({
  to,
  label,
  icon,
}: {
  to: string
  label: string
  icon: string
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex min-w-0 flex-1 flex-col items-center gap-[5px] pb-2 pt-3 transition-opacity active:opacity-70',
          isActive ? 'text-lotto-lavender' : 'text-lotto-lavender/75',
        )
      }
    >
      {({ isActive }) => (
        <>
          <img
            src={icon}
            alt=""
            className={cn('h-6 w-6 object-contain', isActive && 'brightness-110')}
            draggable={false}
          />
          <span className="whitespace-nowrap text-[10px] leading-none">{label}</span>
        </>
      )}
    </NavLink>
  )
}

function NavBarBackground() {
  return (
    <svg
      className="absolute inset-x-0 bottom-0 h-[92px] w-full drop-shadow-[0_-4px_20px_rgba(61,32,120,0.5)]"
      viewBox="0 0 375 92"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient  id="nav-gradient" x1="187.5" y1="0" x2="187.5" y2="92" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B1C69" />
          <stop offset="1" stopColor="#190636"/>
        </linearGradient>
      </defs>
      <path d="M0 46 C0 32 11 24 25 24 H132 C151 24 151 1 187.5 1 C224 1 224 24 243 24 H350 C364 24 375 32 375 46 V92 H0 Z"
        fill="url(#nav-gradient)"
        stroke="#2C213F"
        strokeWidth="2"
      />
    </svg>
  )
}

export function BottomNav() {
  return (
    <nav aria-label="Основная навигация" className="fixed bottom-0 left-1/2 z-50 w-full max-w-[430px] -translate-x-1/2">
      <div className="relative mx-auto h-[92px] max-w-[430px]">
        <NavBarBackground />

        <NavLink
          to="/"
          aria-label="Главная"
          className={({ isActive }) =>
            cn(
              'absolute left-1/2 top-[12px] z-10 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#c65df0] bg-[#321452] shadow-[0_0_10px_rgba(226,118,255,0.7),0_5px_12px_rgba(10,3,20,0.65)] transition-transform active:scale-95',
              !isActive && 'opacity-90',
            )
          }
        >
          <img
            src={wheelIcon}
            alt=""
            className="h-12 w-12 object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.45)]"
            draggable={false}
          />
        </NavLink>

        <div className="absolute inset-x-0 bottom-0 flex h-[74px] items-end px-1">
          <div className="flex flex-[2]">
            {leftNavItems.map((item) => (
              <NavItem key={item.to} {...item} />
            ))}
          </div>

          <div className="w-[88px] shrink-0" aria-hidden="true" />

          <div className="flex flex-[2]">
            {rightNavItems.map((item) => (
              <NavItem key={item.to} {...item} />
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
