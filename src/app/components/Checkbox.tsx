import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export function Checkbox({ checked, onChange, label, className = '' }: CheckboxProps) {
  return (
    <label className={`flex items-center gap-2 cursor-pointer ${className}`}>
      <div
        onClick={() => onChange(!checked)}
        className={`w-5 h-5 border-2 rounded flex items-center justify-center transition-all ${
          checked
            ? 'bg-[#2F9CC5] border-[#2F9CC5]'
            : 'bg-white border-[rgba(88,89,91,0.4)]'
        }`}
      >
        {checked && <Check size={14} className="text-white" strokeWidth={3} />}
      </div>
      {label && <span className="text-[#58595B]">{label}</span>}
    </label>
  );
}
