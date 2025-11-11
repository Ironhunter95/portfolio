import { HeroSection } from './components/Sections/Hero';
import { Skills } from './components/Sections/Skills';

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <main>
        <HeroSection />
        <Skills />
      </main>
    </div>
  );
}
