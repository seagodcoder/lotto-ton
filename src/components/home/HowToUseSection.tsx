import howToUseImg from '@/assets/how-to-use.png'
import playIcon from '@/assets/icons/play-white-icon.svg'
import { Button } from '@/components/button'
import { SectionTitle } from '@/components/typography'

export function HowToUseSection() {
  return (
    <section className="px-4 pb-10 pt-1">
      <SectionTitle className="mb-6">
        Как использовать
        <span className="block">лотерею</span>
      </SectionTitle>

      <Button
        className="group relative aspect-video w-full overflow-hidden rounded-[17px] border-2 border-white/20 shadow-[0_2px_16px_0_rgba(253,154,255,0.45)]"
      >
        <img
          src={howToUseImg}
          alt="Как использовать лотерею"
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(90deg,#C89100_0%,#FFE090_50%,#C89100_100%)] p-[2px] shadow-[0_0_16px_rgba(147,39,255,0.8)] transition-transform group-active:scale-95">
            <span className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-[#9327FF] to-[#160A5A]">
              <img src={playIcon} alt="" className="h-[15px] w-[14px] translate-x-px" draggable={false} />
            </span>
          </span>
        </span>
      </Button>
    </section>
  )
}
