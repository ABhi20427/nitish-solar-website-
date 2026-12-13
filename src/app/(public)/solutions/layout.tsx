import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/solutions' },
  title: 'Solar Solutions for Homes, Business & Industry',
  description:
    'Compare residential, commercial and industrial solar options, from subsidised home rooftops to multi-megawatt captive plants.',
};

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
