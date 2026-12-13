import { Metadata } from 'next';
import { DiscoverSolarExperience } from '@/components/public/discover-solar/discover-solar-experience';

export const metadata: Metadata = {
  alternates: { canonical: '/discover-solar' },
  title: 'Discover Your Solar: Roof Measurement Tool',
  description:
    'Measure your actual roof geometry using real satellite spatial data, calculate panel capacity, simulate solar generation, and estimate your DISCOM net metering savings.',
};

export default function DiscoverSolarPage() {
  return (
    <main className="min-h-screen bg-[#070A0F]">
      <DiscoverSolarExperience isOpen={true} isStandalonePage={true} />
    </main>
  );
}
