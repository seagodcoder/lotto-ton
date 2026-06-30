import type { ButtonHTMLAttributes, ComponentPropsWithoutRef, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

export function Button({ type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} {...props} />
}

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  contentClassName?: string
}

export function NeonButton({
  children,
  className,
  contentClassName,
  ...props
}: NeonButtonProps) {
  return (
    <Button
      className={cn(
        'h-12 w-full rounded-[16px] bg-[linear-gradient(180deg,#20D9FF_0%,#8B4DFF_50%,#EC42BD_100%)] p-[2px] shadow-[0_0_16px_rgba(253,154,255,0.45)] transition-transform active:scale-[0.98]',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'relative flex h-full w-full items-center justify-center rounded-[14px] bg-gradient-to-b from-[#241050] to-[#090016] text-[16px] font-medium text-white',
          contentClassName,
        )}
      >
        {children}
      </span>
    </Button>
  )
}

interface SelectableNumberButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
}

export function SelectableNumberButton({
  children,
  className,
  selected = false,
  ...props
}: SelectableNumberButtonProps) {
  return (
    <Button
      className={cn(
        'aspect-square max-h-[68px] rounded-2xl bg-white/30 p-[2px] transition-all active:scale-95',
        selected
          ? 'shadow-[0_2px_16px_0_rgba(253,154,255,0.45)]'
          : '',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'flex h-full w-full items-center justify-center rounded-[14px] text-[16px] font-medium text-white',
          selected
            ? 'bg-gradient-to-b from-[#00C2FF] to-[#FF00D6]'
            : 'bg-[#210A45]',
        )}
      >
        {children}
      </span>
    </Button>
  )
}

interface OutlineActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  contentClassName?: string
}

export function OutlineActionButton({
  children,
  className,
  contentClassName,
  disabled,
  ...props
}: OutlineActionButtonProps) {
  return (
    <Button
      disabled={disabled}
      className={cn(
        'h-[42px] flex-1 rounded-full bg-[linear-gradient(90deg,#C89100_0%,#FFE090_50%,#C89100_100%)] p-px transition-all active:scale-[0.98]',
        disabled && 'opacity-25',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'flex h-full w-full items-center justify-center gap-2 rounded-full bg-[#180435] text-[14px] font-medium text-white',
          contentClassName,
        )}
      >
        {children}
      </span>
    </Button>
  )
}

type GradientButtonVariant = 'primary' | 'secondary' | 'legacy-primary' | 'cta'

const outerClassName =
  'flex h-12 w-full items-center justify-center rounded-[16px] bg-[linear-gradient(90deg,#C89100_0%,#FFE090_50%,#C89100_100%)] p-[2px] text-[16px] font-medium text-white transition-transform active:scale-[0.98]'

const variantClassNames: Record<'primary' | 'secondary', string> = {
  primary: 'bg-gradient-to-b from-[#9327FF] to-[#160A5A]',
  secondary: 'bg-gradient-to-b from-[#EC42BD] to-[#2F1BAE]',
}

function GradientButtonContent({
  children,
  variant,
  className,
}: {
  children: ReactNode
  variant: 'primary' | 'secondary'
  className?: string
}) {
  return (
    <span
      className={cn(
        'flex h-full w-full items-center justify-center rounded-[14px] shadow-[inset_0_1px_2px_rgba(255,255,255,0.25)]',
        variantClassNames[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  contentClassName?: string
  fullWidth?: boolean
  variant?: GradientButtonVariant
}

export function GradientButton({
  children,
  className,
  contentClassName,
  fullWidth = false,
  variant = 'primary',
  ...props
}: GradientButtonProps) {
  if (variant === 'legacy-primary' || variant === 'cta') {
    return (
      <Button
        className={cn(variant === 'cta' ? 'btn-cta' : 'btn-primary', fullWidth && 'w-full', className)}
        {...props}
      >
        {children}
      </Button>
    )
  }

  return (
    <Button className={cn(outerClassName, fullWidth && 'w-full', className)} {...props}>
      <GradientButtonContent variant={variant} className={contentClassName}>
        {children}
      </GradientButtonContent>
    </Button>
  )
}

interface GradientButtonLinkProps extends ComponentPropsWithoutRef<typeof Link> {
  contentClassName?: string
  variant?: 'primary' | 'secondary'
}

export function GradientButtonLink({
  children,
  className,
  contentClassName,
  variant = 'primary',
  ...props
}: GradientButtonLinkProps) {
  return (
    <Link className={cn(outerClassName, className)} {...props}>
      <GradientButtonContent variant={variant} className={contentClassName}>
        {children}
      </GradientButtonContent>
    </Link>
  )
}
