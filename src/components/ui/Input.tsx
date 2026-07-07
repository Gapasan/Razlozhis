import type { InputHTMLAttributes } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string }

export function Input({ id, label, ...props }: Props) {
  return <div className="ui-field"><label htmlFor={id}>{label}</label><input id={id} {...props} /></div>
}
