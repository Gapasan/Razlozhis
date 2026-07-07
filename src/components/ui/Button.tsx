import Link from 'next/link'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  className?: string
  href?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'dark' | 'secondary' | 'ghost' | 'accent' | 'light'
}

export function Button({
  children,
  className = '',
  href,
  size = 'md',
  variant = 'primary',
  ...props
}: Props) {
  const classes = `ui-button ui-button-${variant} ui-button-${size} ${className}`.trim()
  if (href) return <Link className={classes} href={href}>{children}</Link>
  return <button className={classes} {...props}>{children}</button>
}
