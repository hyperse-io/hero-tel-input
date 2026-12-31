import type { FC } from 'react';
import type { Metadata } from 'next';
import { Footer } from '@/components/Footer';
import { HomeView } from './widgets/HomeView';

export const metadata: Metadata = {
  title: 'Hyperse Hero Tel Input',
  description:
    'Hyperse HeroTelInput is a modern, accessible, and feature-rich international telephone input component built with React and HeroUI.',
};

const IndexPage: FC = () => {
  return (
    <>
      <main className="container mx-auto max-w-7xl">
        <HomeView />
      </main>
      <Footer />
    </>
  );
};

export default IndexPage;
