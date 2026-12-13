import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/residential' },
  title: 'Home Rooftop Solar in Chennai, 3–15 kW',
  description:
    'Turnkey home solar systems from 3 kW to 15 kW, designed around your roof, with PM Surya Ghar subsidy support.',
};

export default function ResidentialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
