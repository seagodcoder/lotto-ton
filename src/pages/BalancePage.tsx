import { GradientBackground } from '@/components/background'
import { Button, GradientButton } from '@/components/button'
import { SectionTitle } from '@/components/typography'

const steps = [
  {
    title: 'Выберите способ оплаты',
    text: 'У нас поддерживаются различные способы оплаты: банковские карты, электронные кошельки, криптовалюты. Выберите тот, который вам удобнее всего.',
  },
  {
    title: 'Введите сумму пополнения',
    text: 'Введите сумму, на которую хотите пополнить баланс. Минимальная сумма зависит от выбранного способа оплаты и отображается перед подтверждением.',
  },
  {
    title: 'Нажмите «Пополнить баланс»',
    text: 'После нажатия на кнопку «Пополнить баланс» вы будете перенаправлены на страницу оплаты выбранного вами способа оплаты.',
  },
  {
    title: 'Завершите оплату',
    text: 'Следуйте инструкциям на странице оплаты. После успешного завершения операции, баланс вашего аккаунта будет пополнен на введенную вами сумму.',
  },
] as const

const transactions = [
  { date: '25 июня, 2023', time: '11:44', amount: '$200' },
  { date: '21 июня, 2023', time: '17:13', amount: '$400' },
  { date: '19 июня, 2023', time: '15:35', amount: '$1 500' },
  { date: '12 июня, 2023', time: '19:31', amount: '$900' },
  { date: '8 июня, 2023', time: '08:18', amount: '$150' },
  { date: '2 июня, 2023', time: '10:43', amount: '$200' },
  { date: '29 мая, 2023', time: '14:24', amount: '$5 000' },
] as const

export function BalancePage() {
  return (
    <div className="pb-8">
      <SectionTitle as="h1" className="pb-8 pt-5">Пополнение баланса</SectionTitle>

      <div className="mx-4 rounded-[24px] border-[1px] border-white/20 bg-gradient-to-r from-[#9327FF] to-[#160A5A] p-5 shadow-[0_2px_16px_0_rgba(253,154,255,0.45)]">
        <p className="text-[14px] text-white">Текущий баланс</p>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-[38px] font-semibold leading-none tracking-[-0.04em] text-white">410 TON</span>
          <span className="text-[20px] text-[#ae6ccf]">120 LTT</span>
        </div>

        <div className="mx-1 mt-7">
          <GradientButton>Пополнить баланс</GradientButton>
        </div>
      </div>

      <GradientBackground className="mx-4 mt-8 px-3 py-5 text-center">
        <p className="text-[14px] text-white">Мой TON кошелёк</p>
        <p className="mt-2 break-all text-[14px] leading-none text-[#df91eb]">
          UQDemoWalletAddressForPreviewOnly
        </p>
      </GradientBackground>

      <section className="mx-4 mt-12">
        <SectionTitle className="mb-7">
          Инструкции по
          <span className="block">пополнению баланса</span>
        </SectionTitle>
        <p className="mb-7 text-[14px] leading-[17px] text-white/80">
          Пополнение баланса вашего аккаунта — это простой и быстрый процесс. Следуйте этим шагам:
        </p>

        <ol className="flex flex-col gap-7">
          {steps.map((step, index) => (
            <li key={step.title}>
              <p className="text-[16px] font-medium leading-snug text-white/80">
                <span className="text-[#d577f0]">{index + 1}.</span> {step.title}
              </p>
              <p className="mt-1.5 text-[12px] leading-[17px] text-white/60">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <GradientBackground className="mx-4 mt-7 px-5 py-6 text-center">
        <p className="text-[20px] font-medium text-[#dcb5ff]">☝️ Обратите внимание</p>
        <p className="mx-auto mt-4 max-w-[300px] text-[12px] leading-[16px] text-white/80">
          Время зачисления средств на баланс может варьироваться в зависимости от выбранного способа оплаты. Если у вас возникли проблемы с пополнением баланса, свяжитесь с нашей службой поддержки.
        </p>
      </GradientBackground>

      <section className="mx-4 mt-12">
        <SectionTitle className="mb-6">История пополнений</SectionTitle>

        <GradientBackground className="overflow-hidden px-3 pb-4 pt-5">
          <div className="grid grid-cols-[1.2fr_0.8fr_1fr] gap-2 px-1 pb-4 text-[11px] text-[#d878ee]">
            <span>Дата</span>
            <span className="text-center">Сумма</span>
            <span className="text-right">Статус</span>
          </div>

          <div className="flex flex-col gap-3">
            {transactions.map((tx) => (
              <div key={`${tx.date}-${tx.time}`} className="grid grid-cols-[1.2fr_0.8fr_1fr] items-center gap-2 px-1">
                <div>
                  <p className="text-[11px] text-white">{tx.date}</p>
                  <p className="mt-0.5 text-[10px] text-white/55">{tx.time}</p>
                </div>
                <span className="text-center text-[11px] font-medium text-white">{tx.amount}</span>
                <div className="flex justify-end">
                  <span className="min-w-[72px] rounded-full bg-gradient-to-b from-[#54DF75] to-[#0BB43B] px-2 py-1 text-center text-[10px] font-medium text-white">
                    Успешно
                  </span>
                </div>
              </div>
            ))}
          </div>

          <Button className="mt-4 flex w-full items-center justify-center gap-1 py-2 text-[11px] text-white/60 transition-colors active:text-white">
            Показать больше
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Button>
        </GradientBackground>
      </section>
    </div>
  )
}
