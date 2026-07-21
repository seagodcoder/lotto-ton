import { useRef, useState } from 'react'
import timecountIcon from '@/assets/icons/timecount-icon.svg'
import teamsIcon from '@/assets/icons/teams-icon.svg'
import { GradientButton, GradientButtonLink } from '@/components/button'

type JackpotCard = {
  id: string
  frequency: string
  amount: string
  ticketPrice?: number
  cardBackground: string
  wheelBackground: string
  wheelBorder: string
  metaBackground: string
  darkText?: boolean
}

const jackpotCards: JackpotCard[] = [
  {
    id: 'daily',
    frequency: 'ежедневная',
    amount: '$10,000',
    ticketPrice: 1,
    cardBackground: 'linear-gradient(180deg, #120329 0%, #39136d 100%)',
    wheelBackground: 'radial-gradient(circle at center, #4d1c81 0%, #32105e 55%, #1b0738 100%)',
    wheelBorder: '#7136a3',
    metaBackground: 'rgba(24, 4, 53, 0.72)',
  },
  {
    id: 'weekly',
    frequency: 'еженедельная',
    amount: '$10,000',
    ticketPrice: 2,
    cardBackground: 'linear-gradient(180deg, #220729 0%, #6d1c2c 100%)',
    wheelBackground: 'radial-gradient(circle at center, #6e2467 0%, #43113f 57%, #27091f 100%)',
    wheelBorder: '#9b497d',
    metaBackground: 'rgba(45, 5, 18, 0.54)',
  },
  {
    id: 'free',
    frequency: 'бесплатная',
    amount: '$100',
    cardBackground: 'linear-gradient(180deg, #15153f 0%, #12386e 100%)',
    wheelBackground: 'radial-gradient(circle at center, #273d79 0%, #172c62 57%, #0b1641 100%)',
    wheelBorder: '#3053b4',
    metaBackground: 'rgba(3, 31, 75, 0.64)',
  },
  {
    id: 'monthly',
    frequency: 'ежемесячная',
    amount: '$10,000',
    ticketPrice: 3,
    cardBackground: 'linear-gradient(180deg, #ffb72a 0%, #ff8948 100%)',
    wheelBackground: 'radial-gradient(circle at center, #ffd52d 0%, #f6a52c 60%, #ec742f 100%)',
    wheelBorder: '#ffdf5c',
    metaBackground: 'rgba(255, 188, 55, 0.42)',
    darkText: true,
  },
]

function WheelBackground({ card }: { card: JackpotCard }) {
  return (
    <div className="relative mx-auto h-[260px] w-[260px]">
      <div
        className="absolute inset-0 rounded-full border-2 shadow-[0_0_28px_rgba(140,62,213,0.35)]"
        style={{ background: card.wheelBackground, borderColor: card.wheelBorder }}
      />
      <div
        className="absolute inset-[5px] rounded-full opacity-30"
        style={{
          background: `repeating-conic-gradient(from -11.25deg, rgba(255,255,255,.18) 0deg 22.5deg, rgba(0,0,0,.2) 22.5deg 45deg)`,
        }}
      />
      <div className="absolute inset-[16px] rounded-full border border-white/15" />
      <div className="absolute inset-[34px] rounded-full border border-white/10" />
    </div>
  )
}

function ArcText({ card, position }: { card: JackpotCard; position: 'top' | 'bottom' }) {
  const pathId = `${card.id}-arc-${position}`
  const pathD = position === 'top' ? 'M 55 95 A 75 75 0 0 1 205 95' : 'M 205 155 A 75 75 0 0 1 55 155'

  return (
    <svg
      className={`pointer-events-none absolute left-1/2 w-[260px] -translate-x-1/2 ${position === 'top' ? 'top-[18px]' : 'bottom-[18px]'}`}
      viewBox="0 0 260 260"
      aria-hidden="true"
    >
      <defs><path id={pathId} d={pathD} fill="none" /></defs>
      <text fill={card.darkText ? '#160415' : 'white'} fontSize="11" letterSpacing="3.5" opacity="0.94">
        <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
          {position === 'top' ? card.frequency : 'лотерея'}
        </textPath>
      </text>
    </svg>
  )
}

function JackpotSlide({ card }: { card: JackpotCard }) {
  return (
    <article
      aria-label={`${card.frequency} лотерея, джекпот ${card.amount}`}
      aria-roledescription="слайд"
      className="relative mt-8 h-[448px] w-[calc(100vw-32px)] max-w-[288px] shrink-0 snap-center rounded-[16px] border border-white/20 px-6 pb-6 pt-[256px] shadow-[0_14px_28px_rgba(0,0,0,0.25)]"
      style={{ background: card.cardBackground }}
    >
      <div className="absolute -top-8 left-1/2 w-[280px] -translate-x-1/2">
        <WheelBackground card={card} />
        <ArcText card={card} position="top" />
        <ArcText card={card} position="bottom" />

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="hero-jackpot-title text-[46px] font-black uppercase leading-none tracking-[-0.04em]">JACKPOT</h2>
          <p className={`hero-jackpot-amount -mt-0.5 font-black leading-none tracking-[-0.065em] ${card.amount.length <= 4 ? 'text-[78px]' : 'text-[62px]'}`}>
            {card.amount}
          </p>
        </div>
        <span className="pointer-events-none absolute right-2 top-[125px] text-[18px] text-white drop-shadow-[0_0_6px_white]">✦</span>
      </div>

      <div className={`flex flex-col gap-2 ${card.ticketPrice ? '' : 'pt-14'}`}>
        {card.ticketPrice && <GradientButton>Купить билет&nbsp;&nbsp; {card.ticketPrice} TON</GradientButton>}
        <GradientButtonLink to="/bet" variant="secondary">Сделать ставку</GradientButtonLink>
      </div>

      <div className="absolute inset-x-6 bottom-6 flex items-center gap-1.5">
        <div className="flex h-[34px] flex-1 items-center justify-center gap-2 rounded-full border border-white/25" style={{ background: card.metaBackground }}>
          <img src={timecountIcon} alt="" className={`h-4 w-4 ${card.darkText ? 'brightness-0' : ''}`} draggable={false} />
          <span className={`text-[13px] font-medium ${card.darkText ? 'text-black' : 'text-white/90'}`}>00:24:12</span>
        </div>
        <div className="flex h-[34px] flex-1 items-center justify-center gap-2 rounded-full border border-white/25" style={{ background: card.metaBackground }}>
          <img src={teamsIcon} alt="" className={`h-4 w-4 ${card.darkText ? 'brightness-0' : ''}`} draggable={false} />
          <span className={`text-[13px] font-medium ${card.darkText ? 'text-black' : 'text-white/90'}`}>2</span>
        </div>
      </div>
    </article>
  )
}

export function JackpotCards() {
  const [activeSlide, setActiveSlide] = useState(0)
  const touchStartX = useRef<number | null>(null)

  const finishSwipe = (endX: number) => {
    if (touchStartX.current === null) return
    const distance = touchStartX.current - endX
    if (Math.abs(distance) >= 40) {
      setActiveSlide((current) =>
        distance > 0
          ? Math.min(current + 1, jackpotCards.length - 1)
          : Math.max(current - 1, 0),
      )
    }
    touchStartX.current = null
  }

  return (
    <section className="pb-2 pt-1" aria-label="Джекпоты">
      <div
        className="flex justify-center px-4 pb-1"
        onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX }}
        onTouchEnd={(event) => finishSwipe(event.changedTouches[0].clientX)}
        onTouchCancel={() => { touchStartX.current = null }}
      >
        <JackpotSlide key={jackpotCards[activeSlide].id} card={jackpotCards[activeSlide]} />
      </div>

      <div className="mt-4 flex justify-center gap-1" aria-label={`${activeSlide + 1} из ${jackpotCards.length}`}>
        {jackpotCards.map((card, index) => (
          <button
            key={card.id}
            type="button"
            onClick={() => setActiveSlide(index)}
            className={`h-2 rounded-full transition-all ${index === activeSlide ? 'w-4 bg-[#dc78f4]' : 'w-2 bg-white/20'}`}
            aria-label={`Показать ${index + 1} джекпот`}
            aria-current={index === activeSlide ? 'true' : undefined}
          />
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        Джекпот {activeSlide + 1} из {jackpotCards.length}: {jackpotCards[activeSlide].frequency}, {jackpotCards[activeSlide].amount}
      </p>
    </section>
  )
}
