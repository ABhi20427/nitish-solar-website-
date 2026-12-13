import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/quote' },
  title: 'Get a Free Solar Quote',
  description:
    'Request a solar quote with system sizing, subsidy breakdown, payback estimate and a free site survey from Nitish Solar.',
};

export default function QuoteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
