import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us: Solar Engineers in Chennai',
  description:
    'Meet the team behind Nitish Solar: our mission, engineering principles and quality standards for every solar system we design and install.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
