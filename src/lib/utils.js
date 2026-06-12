import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString) {
  if (!dateString) return '—'
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function truncate(str, length = 40) {
  if (!str) return '—'
  return str.length > length ? `${str.slice(0, length)}…` : str
}

export function truncateId(id, length = 8) {
  if (!id) return '—'
  return id.length > length ? `${id.slice(0, length)}…` : id
}
