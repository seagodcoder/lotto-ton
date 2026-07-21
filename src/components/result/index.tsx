import { GradientBackground } from '@/components/background'
import { GradientButton } from '@/components/button'
import { cn } from '@/lib/utils'

type PrizeResultVariant = 'jackpot' | 'win'

interface PrizeResultProps {
  variant: PrizeResultVariant
}

const resultConfig: Record<
  PrizeResultVariant,
  { eyebrow: string; eyebrowClassName: string; headline: string; headlineClassName: string }
> = {
  jackpot: {
    eyebrow: 'Рекордный',
    eyebrowClassName: 'text-[38px]',
    headline: 'ДЖЕКПОТ',
    headlineClassName: 'text-[58px]',
  },
  win: {
    eyebrow: 'Сумма',
    eyebrowClassName: 'text-[48px]',
    headline: 'ВЫИГРЫША',
    headlineClassName: 'text-[48px]',
  },
}

export function PrizeResult({ variant }: PrizeResultProps) {
  const config = resultConfig[variant]

  return (
    <div className="flex min-h-[calc(100dvh-128px)] items-center px-4 pb-3 pt-8">
      <GradientBackground
        borderColor="gold"
        className="relative h-[294px] w-full px-6 text-center shadow-[0_14px_30px_rgba(64,32,0,0.45)]"
      >
        <h1
          className={cn(
            'result-title-top pointer-events-none absolute left-1/2 top-[-20px] z-20 -translate-x-1/2 whitespace-nowrap font-black leading-none',
            config.eyebrowClassName,
          )}
        >
          {config.eyebrow}
        </h1>
        <p
          className={cn(
            'result-title-gold pointer-events-none absolute left-1/2 top-[27px] z-30 -translate-x-1/2 whitespace-nowrap font-black leading-none',
            config.headlineClassName,
          )}
        >
          {config.headline}
        </p>

        <div className="pt-[125px]">
          <p className="text-[14px] text-[#d878ee]">Вы выиграли</p>
          <p className="mt-1 text-[50px] font-medium leading-[60px] tracking-[-0.03em] text-[#d4a6ff]">
            $100 000
          </p>
          <GradientButton className="mt-3.5">Забрать выигрыш!</GradientButton>
        </div>
      </GradientBackground>
    </div>
  )
}
