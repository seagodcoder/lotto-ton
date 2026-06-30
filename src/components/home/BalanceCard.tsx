import balanceIcon from '@/assets/icons/balance.svg'
import winningIcon from '@/assets/icons/winning.svg'
import { GradientBackground } from '@/components/background'

export function BalanceCard() {
  return (
    <GradientBackground direction="dark-to-light" borderWidth={2} className="mx-4 px-4 py-3.5">
      <div className="flex items-center justify-between py-1">
        <div className="flex items-center gap-2.5">
          <img src={balanceIcon} alt="" className="h-4 w-[16px]" draggable={false} />
          <span className="text-[15px] text-white/90">Баланс</span>
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[15px] font-semibold text-white">410 TON</span>
          <span className="text-[13px] text-white/35">120 LTT</span>
        </div>
      </div>

      <div className="my-2.5 h-px bg-[#4a2d8a]/40" />

      <div className="flex items-center justify-between py-1">
        <div className="flex items-center gap-2.5">
          <img src={winningIcon} alt="" className="h-4 w-4" draggable={false} />
          <span className="text-[15px] text-white/90">Выигрыш</span>
        </div>
        <span className="text-[15px] font-semibold text-white">$1 320 530</span>
      </div>
    </GradientBackground>
  )
}
