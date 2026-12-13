import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { initials } from '../lib/format'

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

/* ---------- Card ---------- */

type CardProps = {
  children: ReactNode
  className?: string
  /** Borda avermelhada para cards em destaque. */
  accent?: boolean
}

export function Card({ children, className, accent }: CardProps) {
  return (
    <div
      className={cx(
        'rounded-[20px] border bg-surface p-4',
        accent ? 'border-line-accent' : 'border-line',
        className,
      )}
    >
      {children}
    </div>
  )
}

/* ---------- Botão ---------- */

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary'
  full?: boolean
}

export function Button({ variant = 'primary', full, className, type = 'button', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-bold transition active:scale-[0.98] disabled:opacity-50',
        variant === 'primary'
          ? 'bg-accent text-on-accent shadow-glow'
          : 'border border-line-strong bg-surface text-ink',
        full && 'w-full',
        className,
      )}
      {...rest}
    />
  )
}

/* ---------- Chip (pílula) ---------- */

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean
}

export function Chip({ active, className, type = 'button', ...rest }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={active}
      className={cx(
        'inline-flex h-9 shrink-0 items-center rounded-full px-3.5 text-[13px] transition',
        active
          ? 'bg-accent font-bold text-on-accent'
          : 'border border-line-strong font-semibold text-ink-soft',
        className,
      )}
      {...rest}
    />
  )
}

/* ---------- Avatar com iniciais ---------- */

type AvatarProps = {
  name: string
  size?: number
  ring?: boolean
  className?: string
}

export function Avatar({ name, size = 40, ring, className }: AvatarProps) {
  return (
    <span
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full bg-raised font-bold text-ink',
        ring && 'ring-2 ring-accent',
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.34) }}
      aria-label={name}
      role="img"
    >
      {initials(name)}
    </span>
  )
}

/* ---------- Bolinha com a cor do time ---------- */

type TeamDotProps = {
  color: string
  size?: number
  label?: string
}

export function TeamDot({ color, size = 32, label }: TeamDotProps) {
  return (
    <span
      className="inline-block shrink-0 rounded-full ring-3 ring-white/10"
      style={{ width: size, height: size, background: color }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  )
}

/* ---------- Cabeçalho de seção ---------- */

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-base font-bold">{children}</h2>
      {action}
    </div>
  )
}

/* ---------- Estado vazio / em construção ---------- */

export function Placeholder({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Card className="flex flex-col gap-1.5 border-dashed text-center">
      <p className="text-[15px] font-bold">{title}</p>
      {children && <p className="text-[13px] leading-relaxed text-muted">{children}</p>}
    </Card>
  )
}
