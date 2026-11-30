export function StatusBadge({ children, tone }: { children: string; tone: 'green' | 'yellow' | 'red' | 'gray' | 'blue' }) {
  const map = {
    green: 'bg-accent/20 text-[#3d6b12]',
    yellow: 'bg-amber-100 text-amber-800',
    red: 'bg-red-100 text-red-800',
    gray: 'bg-neutral-200 text-neutral-700',
    blue: 'bg-sky-100 text-sky-800',
  }
  return <span className={`inline-flex rounded px-2 py-0.5 text-[11px] font-semibold uppercase ${map[tone]}`}>{children}</span>
}
