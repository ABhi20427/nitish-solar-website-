import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/industrial' },
  title: 'Industrial Solar Power Plants',
  description:
    'High-capacity captive solar plants for factories and manufacturing sites, engineered for heavy machinery loads.',
};

export default function IndustrialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
