'use client';

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { useI18n } from '@/i18n/context';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

const Toaster = ({ ...props }: ToasterProps) => {
  const { messages } = useI18n();
  return (
    <Sonner
      theme="light"
      position="top-center"
      containerAriaLabel={messages.common.notifications}
      duration={3000}
      // 続けて追加しても通知が重なってヘッダーを覆わないよう、1件ずつ出す
      visibleToasts={1}
      // iPhone の時計やカメラの下に隠れないようにする
      mobileOffset={{ top: 'calc(1rem + env(safe-area-inset-top))' }}
      toastOptions={{
        classNames: {
          toast: '!border-main/15 !bg-main !text-sub',
          success: '[&_[data-icon]]:text-accent',
          actionButton:
            '!h-11 !shrink-0 !rounded-control !bg-accent !px-4 !text-sm !font-bold !text-main',
        },
      }}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
          // sonner 既定の ui-sans-serif 系は iOS の WebView で日本語の字形が見つからず □ になる。本文と同じ指定にそろえる
          fontFamily: 'var(--app-font)',
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
