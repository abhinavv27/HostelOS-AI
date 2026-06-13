'use client'

import { useId } from 'react'

import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

export interface Checkbox4Props {
  label: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  id?: string;
  disabled?: boolean;
}

export const Checkbox4 = ({ label, checked, onCheckedChange, id: customId, disabled }: Checkbox4Props) => {
  const generatedId = useId()
  const id = customId || generatedId

  return (
    <div className='flex items-start gap-3'>
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(checked) => onCheckedChange?.(checked === true)}
        disabled={disabled}
        className='mt-0.5 data-[state=checked]:border-accent data-[state=checked]:bg-accent'
      />
      <Label
        htmlFor={id}
        className={`text-sm font-medium transition-colors ${
          checked ? 'text-tertiary line-through' : 'text-primary'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        {label}
      </Label>
    </div>
  )
}

export default Checkbox4;

