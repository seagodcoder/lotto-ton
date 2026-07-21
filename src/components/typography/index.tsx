import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

interface PageTitleProps extends ComponentPropsWithoutRef<'h1'> {
  tone?: 'lavender' | 'white'
  variant?: 'default' | 'gradient'
}

export function PageTitle({
  className,
  tone = 'lavender',
  variant = 'default',
  ...props
}: PageTitleProps) {
  return (
    <h1
      className={cn(
        variant === 'gradient'
          ? 'bg-gradient-to-b from-white to-[#A96FFF] bg-clip-text px-4 text-center text-[24px] font-medium leading-[31px] text-transparent drop-shadow-[0_0_8px_rgba(218,140,245,0.65)]'
          : tone === 'white'
            ? 'page-title-light'
            : 'page-title',
        className,
      )}
      {...props}
    />
  )
}

interface SectionTitleProps extends ComponentPropsWithoutRef<'h2'> {
  as?: 'h1' | 'h2'
  size?: 'default' | 'large'
}

export function SectionTitle({ as: Heading = 'h2', className, size = 'default', ...props }: SectionTitleProps) {
  return (
    <Heading
      className={cn(
        'bg-gradient-to-b from-white to-[#A96FFF] bg-clip-text text-center font-medium text-transparent drop-shadow-[0_0_8px_rgba(218,140,245,0.65)]',
        size === 'large' ? 'text-[28px] leading-[36px]' : 'text-[24px] leading-[31px]',
        className,
      )}
      {...props}
    />
  )
}
