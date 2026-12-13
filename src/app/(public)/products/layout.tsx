import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/products' },
  title: 'Solar Panels, Inverters & Batteries',
  description:
    'Browse the solar panels, grid-tie and hybrid inverters, lithium batteries, mounting structures and other equipment we supply.',
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
