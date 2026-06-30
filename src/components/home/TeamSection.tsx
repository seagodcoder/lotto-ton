import person1 from '@/assets/teams/person1.png'
import person2 from '@/assets/teams/person2.png'
import person3 from '@/assets/teams/person3.png'
import person4 from '@/assets/teams/person4.png'
import person5 from '@/assets/teams/person5.png'
import person6 from '@/assets/teams/person6.png'
import inviteIcon from '@/assets/icons/invite-icon.svg'
import { GradientBackground } from '@/components/background'
import { GradientButton } from '@/components/button'
import { SectionTitle } from '@/components/typography'

const line1 = [
  { avatar: person1, username: '@user2592' },
  { avatar: person2, username: '@user5053' },
  { avatar: person3, username: '@user5982' },
] as const

const line2 = [
  { avatar: person4, username: '@user2458' },
  { avatar: person5, username: '@user6033' },
  { avatar: person6, username: '@user2049' },
] as const

function TeamLine({
  label,
  members,
}: {
  label: string
  members: readonly { avatar: string; username: string }[]
}) {
  return (
    <GradientBackground className="px-5 pb-3.5 pt-4">
      <p className="mb-3 text-center text-[11px] leading-none text-[#dc8cf5]/80">{label}</p>
      <div className="flex justify-between gap-2">
        {members.map((member) => (
          <div key={member.username} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
            <img
              src={member.avatar}
              alt=""
              className="h-11 w-11 rounded-[14px] border-2 border-white/30 object-cover shadow-[0_2px_8px_0_rgba(253,154,255,0.45)]"
              draggable={false}
            />
            <span className="max-w-full truncate text-[11px] leading-none text-white/80">{member.username}</span>
          </div>
        ))}
      </div>
    </GradientBackground>
  )
}

export function TeamSection() {
  return (
    <section className="px-4 pb-6 pt-1">
      <SectionTitle className="mb-6">Моя команда</SectionTitle>

      <div className="flex flex-col gap-2.5">
        <TeamLine label="1 линия" members={line1} />
        <TeamLine label="2 линия" members={line2} />
      </div>

      <GradientButton className="mt-6" contentClassName="gap-2">
        <img src={inviteIcon} alt="" className="h-5 w-5" draggable={false} />
        Пригласить
      </GradientButton>
    </section>
  )
}
