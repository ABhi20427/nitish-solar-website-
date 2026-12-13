import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/calculator' },
  title: 'Solar Calculator: System Size, Savings & Payback',
  description:
    'Enter your electricity bill, roof area and property type to estimate solar system size, yearly generation, savings and payback period.',
};

export default function CalculatorLayout({ children }: { children: React.ReactNode }) {
  return children;
}
