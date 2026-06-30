import { BalanceCard } from '@/components/home/BalanceCard'
import { JackpotCards } from '@/components/home/JackpotCards'
import { TeamSection } from '@/components/home/TeamSection'
import { FaqSection } from '@/components/home/FaqSection'
import { HowToUseSection } from '@/components/home/HowToUseSection'

export function HomePage() {
  return (
    <div className="flex flex-col gap-3 pt-1">
      <BalanceCard />
      <JackpotCards />
      <TeamSection />
      <FaqSection />
      <HowToUseSection />
    </div>
  )
}
