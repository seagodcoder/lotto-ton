import profile from '@/assets/teams/profile.png'
import { GradientBackground } from '@/components/background'
import { GradientButton } from '@/components/button'
import { SectionTitle } from '@/components/typography'

export function ProfilePage() {
  return (
    <div className="px-4 pb-8 pt-9">
      <div className="flex items-center justify-center gap-1.5 pb-2">
        <span className="text-[24px] leading-none">👋</span>
        <SectionTitle as="h1">Привет, Мэри</SectionTitle>
      </div>

      <GradientBackground className="relative mt-11 px-6 pb-6 pt-[86px]">
        <div className="flex flex-col items-center">
          <img
            src={profile}
            alt="Мэри Джейн"
            className="absolute left-1/2 top-[-31px] h-[102px] w-[102px] -translate-x-1/2 rounded-[30px] border-2 border-white/30 object-cover shadow-[0_2px_16px_0_rgba(253,154,255,0.45)]"
            draggable={false}
          />

          <h2 className="text-[24px] font-medium leading-[31px] text-white">Мэри Джейн</h2>
          <p className="mt-1 text-[14px] text-[#d478ee]">@user2052</p>
        </div>

        <div className="mb-6 mt-5 h-px bg-white/30" />

        <dl className="flex flex-col gap-4">
          <div>
            <dt className="text-[14px] text-white/55">Номер телефона</dt>
            <dd className="mt-1 text-[14px] text-white/80">+1 (555) 123-4567</dd>
          </div>
          <div>
            <dt className="text-[14px] text-white/55">Email</dt>
            <dd className="mt-1 text-[14px] text-white/80">mary.2001@gmail.com</dd>
          </div>
          <div>
            <dt className="text-[14px] text-white/55">Страна</dt>
            <dd className="mt-1 flex items-center gap-1 text-[14px] text-white/80">
              <span aria-hidden="true">🇺🇸</span>
              США
            </dd>
          </div>
        </dl>

        <GradientButton className="mt-6">Изменить</GradientButton>
      </GradientBackground>
    </div>
  )
}
