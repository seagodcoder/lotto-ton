import { GradientBackground } from '@/components/background'
import { SectionTitle } from '@/components/typography'
import { cn } from '@/lib/utils'

type TicketStatus = 'pending' | 'active' | 'winning' | 'losing'

interface Ticket {
  id: string
  status: TicketStatus
  price: string
  type: string
}

const statusConfig: Record<
  TicketStatus,
  { label: string; emoji: string; className: string }
> = {
  pending: {
    label: 'В ожидании',
    emoji: '⏳',
    className: 'bg-gradient-to-b from-[#716882] to-[#4c455b] text-white',
  },
  active: {
    label: 'Активный',
    emoji: '🔵',
    className: 'bg-gradient-to-b from-[#f8bd24] to-[#b77b00] text-white',
  },
  winning: {
    label: 'Выигрышный',
    emoji: '🎉',
    className: 'bg-gradient-to-b from-[#54df75] to-[#0bb43b] text-white',
  },
  losing: {
    label: 'Проигрышный',
    emoji: '❌',
    className: 'bg-gradient-to-b from-[#b43b35] to-[#6f161e] text-white',
  },
}

const tickets: Ticket[] = [
  { id: 'TWR7890', status: 'pending', price: '1 TON', type: '4.20' },
  { id: 'BTK1234', status: 'active', price: '1 TON', type: '4.20' },
  { id: 'TWR7890', status: 'winning', price: '1 TON', type: '4.20' },
  { id: 'TWR7890', status: 'winning', price: '1 TON', type: '4.20' },
  { id: 'TWR7890', status: 'losing', price: '1 TON', type: '4.20' },
]

function TicketCard({ ticket }: { ticket: Ticket }) {
  const config = statusConfig[ticket.status]

  return (
    <GradientBackground radius="card" className="px-4 py-4">
      <div className="flex items-start justify-between gap-3">
        <span
          className={cn(
            'inline-flex h-5 items-center gap-1 rounded-full px-2 text-[11px] font-medium leading-none',
            config.className,
          )}
        >
          <span className="text-[10px] leading-none">{config.emoji}</span>
          {config.label}
        </span>
        <span className="pt-1 text-[10px] tracking-wide text-white/55">{ticket.id}</span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-4">
        <p className="text-[11px]">
          <span className="text-white/55">Цена билета&nbsp; </span>
          <span className="font-medium text-white">{ticket.price}</span>
        </p>
        <p className="text-right text-[11px]">
          <span className="text-white/55">Тип лотереи&nbsp; </span>
          <span className="font-medium text-white">{ticket.type}</span>
        </p>
      </div>
    </GradientBackground>
  )
}

export function TicketsPage() {
  return (
    <div className="pb-8">
      <SectionTitle as="h1" className="pb-7 pt-7">Мои билеты</SectionTitle>

      <div className="flex flex-col gap-2 px-4">
        {tickets.map((ticket, index) => (
          <TicketCard key={`${ticket.id}-${ticket.status}-${index}`} ticket={ticket} />
        ))}
      </div>
    </div>
  )
}
