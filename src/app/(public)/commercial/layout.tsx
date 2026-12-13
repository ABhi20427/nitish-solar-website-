import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/commercial' },
  title: 'Commercial Rooftop Solar in Chennai',
  description:
    'Turnkey rooftop solar for offices, hotels, hospitals, schools and warehouses, sized to your daytime load to cut operating costs.',
};

export default function CommercialLayout({ children }: { children: React.ReactNode }) {
  return children;
}
