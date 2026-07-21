import { Link } from 'react-router-dom'
import logo from '@/assets/logo.svg'
import communityIcon from '@/assets/menu-icons/hamburger.svg'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full px-4 py-3 backdrop-blur-md">
      <div className="flex items-center justify-between">
        <Link to="/" className="flex h-[32px] w-[148px] shrink-0 items-center" aria-label="LottoTon">
          <span className="flex h-[32px] w-[88px] items-center justify-center rounded-full bg-[linear-gradient(90deg,#FC9512_0%,#FED319_68%,#FFEB1C_100%)] p-px">
            <span className="flex h-full w-full items-center justify-center rounded-full bg-[#170923]">
              <img src={logo} alt="" className="h-full" draggable={false} />
            </span>
          </span>
          <span className="relative -ml-2 flex h-[32px] w-[66px] items-center justify-center rounded-full bg-gradient-to-b from-[#ffbc3d] to-[#d98500] text-[18px] font-semibold leading-none text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]">
            TON
          </span>
        </Link>

        <button
          type="button"
          aria-label="Сообщество"
          className="flex h-[32px] w-[48px] shrink-0 items-center justify-center rounded-full bg-[linear-gradient(90deg,#C89100_0%,#FFE090_50%,#C89100_100%)] p-[2px] shadow-[0_2px_8px_rgba(86,25,145,0.55)]"
        >
          <span className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-[#9327FF] to-[#160A5A] shadow-[inset_0_1px_2px_rgba(255,255,255,0.25)]">
            <img src={communityIcon} alt="" className="h-4 w-4" draggable={false} />
          </span>
        </button>
      </div>
    </header>
  )
}
