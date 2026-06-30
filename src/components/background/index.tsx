import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type GradientDirection = 'dark-to-light' | 'light-to-dark'
type GradientRadius = 'card' | 'panel' | 'pill'

interface GradientBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  borderColor?: 'default' | 'gold'
  borderWidth?: 1 | 2
  direction?: GradientDirection
  radius?: GradientRadius
}

const directionClassNames: Record<GradientDirection, string> = {
  'dark-to-light': 'bg-gradient-to-b from-[#180435] to-[#2A124E]',
  'light-to-dark': 'bg-gradient-to-b from-[#2A124E] to-[#180435]',
}

const radiusClassNames: Record<GradientRadius, string> = {
  card: 'rounded-[16px]',
  panel: 'rounded-[20px]',
  pill: 'rounded-full',
}

export function GradientBackground({
  borderColor = 'default',
  borderWidth = 1,
  className,
  direction = 'light-to-dark',
  radius = 'panel',
  ...props
}: GradientBackgroundProps) {
  return (
    <div
      className={cn(
        borderColor === 'gold' ? 'border-[#C89100]' : 'border-white/20',
        borderWidth === 2 ? 'border-2' : 'border-[1px]',
        directionClassNames[direction],
        radiusClassNames[radius],
        className,
      )}
      {...props}
    />
  )
}
