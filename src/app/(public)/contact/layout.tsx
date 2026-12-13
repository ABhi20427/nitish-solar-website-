import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact Us in Chennai',
  description:
    'Call, email or message Nitish Solar in Chennai about rooftop solar, net metering, subsidies or an industrial solar plant.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
