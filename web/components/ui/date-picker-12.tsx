'use client'

import { useState } from 'react';
import type { FC } from 'react';

import { ChevronDownIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

interface DatePicker12Props {
  dateFrom?: Date;
  dateTo?: Date;
  onDateFromChange?: (date: Date | undefined) => void;
  onDateToChange?: (date: Date | undefined) => void;
}

export const DatePicker12: FC<DatePicker12Props> = ({
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
}) => {
  const [openFrom, setOpenFrom] = useState<boolean>(false);
  const [openTo, setOpenTo] = useState<boolean>(false);

  return (
    <div className="flex w-full flex-col md:flex-row gap-4">
      <div className="flex flex-1 flex-col gap-2">
        <Label htmlFor="date-from" className="px-1 text-xs font-semibold text-secondary">
          Start Date
        </Label>
        <Popover open={openFrom} onOpenChange={setOpenFrom}>
          <PopoverTrigger asChild>
            <Button variant="outline" id="date-from" className="w-full justify-between font-normal rounded-xl h-10 shadow-sm border-border bg-surface hover:bg-elevated hover:text-primary text-secondary">
              {dateFrom
                ? dateFrom.toLocaleDateString('en-US', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })
                : 'Pick a date'}
              <ChevronDownIcon className="ml-2 size-4 text-tertiary" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0 rounded-xl shadow-lg border-border bg-surface" align="start">
            <Calendar
              mode="single"
              selected={dateFrom}
              onSelect={d => {
                if (onDateFromChange) onDateFromChange(d);
                setOpenFrom(false);
              }}
            />
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <Label htmlFor="date-to" className="px-1 text-xs font-semibold text-secondary">
          End Date
        </Label>
        <Popover open={openTo} onOpenChange={setOpenTo}>
          <PopoverTrigger asChild>
            <Button variant="outline" id="date-to" className="w-full justify-between font-normal rounded-xl h-10 shadow-sm border-border bg-surface hover:bg-elevated hover:text-primary text-secondary">
              {dateTo
                ? dateTo.toLocaleDateString('en-US', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })
                : 'Pick a date'}
              <ChevronDownIcon className="ml-2 size-4 text-tertiary" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto overflow-hidden p-0 rounded-xl shadow-lg border-border bg-surface" align="start">
            <Calendar
              mode="single"
              selected={dateTo}
              onSelect={d => {
                if (onDateToChange) onDateToChange(d);
                setOpenTo(false);
              }}
              disabled={dateFrom ? { before: dateFrom } : undefined}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default DatePicker12;
