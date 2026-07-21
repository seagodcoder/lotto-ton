import { GradientBackground } from '@/components/background'
import { GradientButtonLink } from '@/components/button'
import { PageTitle } from '@/components/typography'

export function NotFoundPage() {
  return (
    <div className="px-4 pb-8 pt-8 text-center">
      <GradientBackground className="px-6 py-10">
        <p className="text-sm font-semibold text-lotto-gold">Ошибка 404</p>
        <PageTitle className="px-0 pb-0 pt-3">Страница не найдена</PageTitle>
        <p className="mx-auto mt-3 max-w-[280px] text-sm leading-5 text-white/70">
          Возможно, адрес изменился или в ссылке допущена ошибка.
        </p>
        <GradientButtonLink to="/" className="mt-7">
          Вернуться на главную
        </GradientButtonLink>
      </GradientBackground>
    </div>
  )
}
