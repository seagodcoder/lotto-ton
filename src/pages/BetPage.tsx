import { useState, type KeyboardEvent } from 'react'
import autoDialImg from '@/assets/auto-dial.png'
import timecountIcon from '@/assets/icons/timecount-icon.svg'
import trashIcon from '@/assets/icons/trash-icon.svg'
import starIcon from '@/assets/icons/star-icon.svg'
import addCircleIcon from '@/assets/icons/add-circle-icon.svg'
import { GradientBackground } from '@/components/background'
import {
  Button,
  GradientButton,
  NeonButton,
  OutlineActionButton,
  SelectableNumberButton,
} from '@/components/button'
import { SectionTitle } from '@/components/typography'
import { cn } from '@/lib/utils'

const TOTAL_NUMBERS = 20
const SELECT_COUNT = 4

type Tab = 'select' | 'multi'

function pickRandom(count: number, max: number): number[] {
  const pool = Array.from({ length: max }, (_, i) => i + 1)
  const result: number[] = []
  while (result.length < count) {
    const index = Math.floor(Math.random() * pool.length)
    result.push(pool.splice(index, 1)[0])
  }
  return result.sort((a, b) => a - b)
}

export function BetPage() {
  const [activeTab, setActiveTab] = useState<Tab>('select')
  const [selected, setSelected] = useState<number[]>([])

  const hasSelection = selected.length > 0
  const isComplete = selected.length === SELECT_COUNT

  function toggleNumber(num: number) {
    setSelected((prev) => {
      if (prev.includes(num)) return prev.filter((n) => n !== num)
      if (prev.length >= SELECT_COUNT) return prev
      return [...prev, num].sort((a, b) => a - b)
    })
  }

  function handleAutoPick() {
    setSelected(pickRandom(SELECT_COUNT, TOTAL_NUMBERS))
  }

  function handleClear() {
    setSelected([])
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    const nextTab: Tab = event.key === 'ArrowRight' ? 'multi' : 'select'
    setActiveTab(nextTab)
    document.getElementById(`${nextTab === 'select' ? 'number-selection' : 'multi-bet'}-tab`)?.focus()
  }

  return (
    <div className="pb-8">
      <SectionTitle as="h1" size="large" className="pt-7">Тираж 1393318</SectionTitle>

      <div className="mt-3 flex flex-col items-center">
        <div className="flex items-center gap-1.5">
          <img src={timecountIcon} alt="" className="h-4 w-4" draggable={false} />
          <p className="text-[14px] text-white">До начала розыгрыша осталось:</p>
        </div>
        <p className="mt-1 text-[16px] leading-5 text-[#d878ee]">
          00:24:12
        </p>
      </div>

      <GradientBackground className="mx-4 mt-8 px-6 pb-5 pt-6">
        <div
          className="flex border-b border-[#4a2d8a]/35"
          role="tablist"
          aria-label="Тип ставки"
          onKeyDown={handleTabKeyDown}
        >
          <Button
            type="button"
            role="tab"
            aria-selected={activeTab === 'select'}
            aria-controls="number-selection-panel"
            id="number-selection-tab"
            tabIndex={activeTab === 'select' ? 0 : -1}
            onClick={() => setActiveTab('select')}
            className={cn(
              'flex-1 pb-1.5 text-[11px] transition-colors',
              activeTab === 'select'
                ? 'border-b-2 border-white font-medium text-white'
                : 'text-white/60',
            )}
          >
            Выбор чисел
          </Button>
          <Button
            type="button"
            role="tab"
            aria-selected={activeTab === 'multi'}
            aria-controls="multi-bet-panel"
            id="multi-bet-tab"
            tabIndex={activeTab === 'multi' ? 0 : -1}
            onClick={() => setActiveTab('multi')}
            className={cn(
              'flex-1 pb-1.5 text-[11px] transition-colors',
              activeTab === 'multi'
                ? 'border-b-2 border-white font-medium text-white'
                : 'text-white/60',
            )}
          >
            Мультиставка
          </Button>
        </div>

        {activeTab === 'select' ? (
          <div id="number-selection-panel" role="tabpanel" aria-labelledby="number-selection-tab">
            <p className="mt-7 text-center text-[16px] text-[#d878ee]">
              Выберите {SELECT_COUNT} числа
            </p>

            <NeonButton onClick={handleAutoPick} className="mt-6">
              <img
                alt=""
                src={autoDialImg}
                className="mr-5 -ml-10 h-14 w-14 object-contain"
                draggable={false}
              />
              Автонабор
            </NeonButton>

            <div className="mt-6 grid grid-cols-4 gap-3">
              {Array.from({ length: TOTAL_NUMBERS }, (_, i) => i + 1).map((num) => {
                const isSelected = selected.includes(num)
                return (
                  <SelectableNumberButton
                    key={num}
                    onClick={() => toggleNumber(num)}
                    selected={isSelected}
                    aria-label={`Число ${num}`}
                    aria-pressed={isSelected}
                  >
                    {num}
                  </SelectableNumberButton>
                )
              })}
            </div>

            <div className="mt-[22px] flex gap-2">
              <OutlineActionButton
                onClick={handleClear}
                disabled={!hasSelection}
              >
                <img
                  src={trashIcon}
                  alt=""
                  className={cn('h-4 w-4', !hasSelection && 'opacity-40')}
                  draggable={false}
                />
                Очистить
              </OutlineActionButton>
              <OutlineActionButton
                disabled={!hasSelection}
              >
                <img
                  src={starIcon}
                  alt=""
                  className={cn('h-4 w-4', !hasSelection && 'opacity-40')}
                  draggable={false}
                />
                Сохранить
              </OutlineActionButton>
            </div>

            <GradientButton
              disabled={!isComplete}
              className={cn('mt-4', !isComplete && 'opacity-30')}
              contentClassName="gap-2"
            >
              <img src={addCircleIcon} alt="" className="h-5 w-5" draggable={false} />
              Добавить
            </GradientButton>
          </div>
        ) : (
          <div id="multi-bet-panel" role="tabpanel" aria-labelledby="multi-bet-tab" className="py-10 text-center text-[14px] text-lotto-lavender/70">
            Мультиставка — скоро
          </div>
        )}
      </GradientBackground>
    </div>
  )
}
