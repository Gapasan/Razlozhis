import type { TextareaHTMLAttributes } from 'react'

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }

export function Textarea({ id, label, ...props }: Props) {
  return <div className="ui-field"><label htmlFor={id}>{label}</label><textarea id={id} {...props} /></div>
}
