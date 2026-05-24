import { ReactNode, HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export default function Card({ children, className = '', style, ...props }: CardProps) {
  return (
    <div
      className={`bg-white border border-slate-200 ${className}`}
      style={{
        borderRadius: '20px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}
