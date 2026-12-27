import type { ReactNode } from 'react';
import { RootDocument } from '@/screens/document';

export { viewport } from '@/screens/document';
export default function Layout({ children }: { children: ReactNode }) {
  return <RootDocument>{children}</RootDocument>;
}
