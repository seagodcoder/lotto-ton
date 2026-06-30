import { useState } from 'react'
import news1 from '@/assets/news/news-1.png'
import news2 from '@/assets/news/news-2.png'
import news3 from '@/assets/news/news-3.png'
import { GradientBackground } from '@/components/background'
import { Button, GradientButton } from '@/components/button'
import { SectionTitle } from '@/components/typography'
import beforeIcon from '@/assets/icons/before-icon.svg'
import nextIcon from '@/assets/icons/next-icon.svg'
import arrowIcon from '@/assets/icons/arrow-right-up-icon.svg'
import { cn } from '@/lib/utils'

const newsArticles = [
  {
    id: 1,
    image: news1,
    title: 'Глобальное обновление MagicLotto',
    date: '5 июня 2023',
    excerpt:
      'Обновлен дизайн сайта. Теперь пользование стало более удобным, мобильным, интуитивно понятным, а сам сайт стал ярче и функциональнее.',
  },
  {
    id: 2,
    image: news2,
    title: 'Токеномика QMGT',
    date: '14 мая 2023',
    excerpt:
      'Пока все мы в ожидании первого (приватного) раунда токенсейла Magic Lotto, самое время познакомиться с токеномикой QMGT.',
  },
  {
    id: 3,
    image: news3,
    title: 'Lotto 6/49: Призовой пул в $500 000',
    date: '16 февраля 2023',
    excerpt:
      'Недавно мы решили порадовать вас и обновили призовой пул лотереи Lotto 6/49.',
  },
] as const

export function NewsPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = 12

  return (
    <div className="pb-8">
      <SectionTitle className="pb-6 pt-7">Новости</SectionTitle>

      <div className="flex flex-col gap-8 px-4">
        {newsArticles.map((article) => (
          <GradientBackground key={article.id} radius="card" className="overflow-hidden">
            <img
              src={article.image}
              alt=""
              className="h-[220px] w-full object-cover"
              draggable={false}
            />
            <div className="px-6 pb-7 pt-4">
              <h2 className="text-[20px] font-medium leading-[23px] text-white/90">{article.title}</h2>
              <p className="mt-2 text-[11px] text-white/15">{article.date}</p>
              <p className="mt-4 text-[14px] leading-[18px] text-white/80">{article.excerpt}</p>
            </div>
          </GradientBackground>
        ))}
      </div>

      <div className="mx-4 mt-6 flex items-center justify-between">
        <Button
          type="button"
          aria-label="Предыдущая страница"
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          className="flex h-8 w-8 items-center justify-center text-[#bf6ee7] transition-colors active:bg-white/5"
        >
          <img src={beforeIcon} alt="" className="h-4 w-4" draggable={false} />
        </Button>

        {[1, 2, 3].map((page) => (
          <Button
            key={page}
            type="button"
            onClick={() => setCurrentPage(page)}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-[7px] text-[13px] transition-colors',
              currentPage === page
                ? 'border border-white/10 bg-[#32125b] font-medium text-[#d385ef]'
                : 'text-white active:bg-white/5',
            )}
          >
            {page}
          </Button>
        ))}

        <span className="text-[13px] text-white">...</span>

        <Button
          type="button"
          onClick={() => setCurrentPage(totalPages)}
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-[7px] text-[13px] transition-colors',
            currentPage === totalPages
              ? 'border border-white/10 bg-[#32125b] font-medium text-[#d385ef]'
              : 'text-white active:bg-white/5',
          )}
        >
          {totalPages}
        </Button>

        <Button
          type="button"
          aria-label="Следующая страница"
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          className="flex h-8 w-8 items-center justify-center text-[#bf6ee7] transition-colors active:bg-white/5"
        >
          <img src={nextIcon} alt="" className="h-4 w-4" draggable={false} />
        </Button>
      </div>

      <GradientBackground className="mx-4 mt-12 px-6 pb-6 pt-6">
          <SectionTitle className="mb-8">
            Подпишитесь
            <span className="block">на рассылку</span>
          </SectionTitle>

          <form className="flex flex-col gap-7" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Ваше имя"
              className="border-b-2 border-[#684081]/70 bg-transparent pb-2 text-[14px] text-white placeholder:text-white/20 outline-none focus:border-[#a96fff]"
            />
            <input
              type="email"
              placeholder="Ваш email"
              className="border-b-2 border-[#684081]/70 bg-transparent pb-2 text-[14px] text-white placeholder:text-white/20 outline-none focus:border-[#a96fff]"
            />

            <GradientButton>Подписаться</GradientButton>
          </form>

          <p className="mt-2 text-[11px] leading-relaxed text-white/15">
            Отменить подписку можно в любое время.
          </p>

          <Button
            className="flex items-center gap-1 text-[11px] text-white/80"
          >
            Политика конфиденциальности
            <img src={arrowIcon} alt="" className="h-3.5 w-3.5 opacity-60" draggable={false} />
          </Button>
      </GradientBackground>
    </div>
  )
}
