import type { ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface FilterOption {
  value: string
  label: string
  hex?: string
}

interface FilterDropdownProps {
  label: string
  isActive: boolean
  isOpen: boolean
  onToggle: () => void
  options: FilterOption[]
  selectedValue: string
  onSelect: (value: string) => void
  prefixIcon?: ReactNode
  columns?: 1 | 3
  accent?: 'crimson' | 'navy'
}

/**
 * Reusable animated dropdown filter chip used across the Shop filter bar.
 */
export function FilterDropdown({
  label,
  isActive,
  isOpen,
  onToggle,
  options,
  selectedValue,
  onSelect,
  prefixIcon,
  columns = 1,
  accent = 'crimson',
}: FilterDropdownProps) {
  const activeStyle =
    accent === 'navy'
      ? 'border-[#00548A] bg-[#EDF5FB] text-[#00548A]'
      : 'border-[#CC1D5A] bg-[#FDF0F4] text-[#CC1D5A]'

  return (
    <div className="relative">
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors',
          isActive
            ? activeStyle
            : 'border-black/10 bg-[#FAF8F9] text-[#231F20] hover:border-[#CC1D5A]'
        )}
      >
        {prefixIcon}
        <span>{label}</span>
        <ChevronDown
          className={cn(
            'size-3.5 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className={cn(
              'absolute left-0 z-30 mt-2 rounded-2xl border border-black/8 bg-white shadow-xl',
              columns === 3 ? 'grid w-56 grid-cols-3 gap-1.5 p-2.5' : 'w-48 p-1.5'
            )}
          >
            {options.map((opt) => {
              const selected = selectedValue === opt.value
              if (columns === 3) {
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSelect(opt.value)}
                    className={cn(
                      'rounded-lg py-1.5 text-xs font-semibold transition-colors',
                      selected
                        ? 'bg-[#CC1D5A] text-white'
                        : 'bg-[#FAF8F9] text-[#231F20] hover:bg-[#FDF0F4]'
                    )}
                  >
                    {opt.label}
                  </button>
                )
              }

              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onSelect(opt.value)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium text-[#231F20] hover:bg-[#FDF0F4] hover:text-[#CC1D5A]"
                >
                  <span className="inline-flex items-center gap-2">
                    {opt.hex && (
                      <span
                        className="size-3 rounded-full border border-black/10"
                        style={{ backgroundColor: opt.hex }}
                      />
                    )}
                    {opt.label}
                  </span>
                  {selected && <Check className="size-3.5 text-[#CC1D5A]" />}
                </button>
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
