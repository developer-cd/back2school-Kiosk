import React from 'react';
import { Toaster } from 'sonner';

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      expand={false}
      closeButton
      duration={3500}
      toastOptions={{
        unstyled: true,
        style: {
          fontFamily: 'inherit',
        },
        classNames: {
          toast:
            'bg-white border border-[rgba(88,89,91,0.20)] shadow-xl rounded-2xl px-5 py-4 text-[#58595B] w-[380px] max-w-[calc(100vw-32px)]',
          title: 'text-[15px] font-semibold text-[#58595B] leading-tight',
          description: 'text-[13px] text-[#58595B]/70 mt-1 leading-snug',
          closeButton:
            'text-[#58595B]/50 hover:text-[#58595B] transition-colors',
          success:
            'border-[#8CC63F]/40',
          error:
            'border-[#F05A28]/40',
          info:
            'border-[#2F9CC5]/40',
          warning:
            'border-[#F05A28]/40',
        },
      }}
    />
  );
}

