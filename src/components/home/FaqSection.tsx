import { GradientBackground } from '@/components/background'
import { Button, GradientButton } from '@/components/button'
import { SectionTitle } from '@/components/typography'

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8H13M9 4L13 8L9 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const faqItems = [
  'Цена',
  'Правила',
  'Время проведения розыгрыша',
  'Оплата',
  'Что делать после покупки билетов',
] as const

export function FaqSection() {
  return (
    <section className="px-4 pb-8 pt-1">
      <SectionTitle className="mb-7">FaQ</SectionTitle>

      <GradientBackground className="overflow-hidden px-6 pb-6">
        <p className="flex h-[70px] items-start justify-center border-b border-white/10 pt-[26px] text-[11px] leading-none text-[#dc8cf5]/80">
          Общие вопросы
        </p>

        {faqItems.map((item, index) => (
          <Button
            key={item}
            type="button"
            className={`flex w-full items-center justify-between border-b border-white/10 text-left text-[15px] leading-[18px] text-white/95 transition-colors active:bg-white/5 ${index === 2 || index === 4 ? 'h-[60px]' : 'h-[42px]'}`}
          >
            <span className="max-w-[190px]">{item}</span>
            <span className="shrink-0 text-white">
              <ChevronRight />
            </span>
          </Button>
        ))}

        <GradientButton className="mt-[31px]">Смотреть больше</GradientButton>
      </GradientBackground>
    </section>
  )
}
