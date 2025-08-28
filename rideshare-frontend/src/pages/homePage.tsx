import React from 'react';
import HeroSection from '../components/HeroSection';
import Separator from '../components/seperator';
import HomeButtons from '../components/homeButtons';

const HomePage: React.FC = () => (
  <div className="layout">
    <div style={{ display: 'flex' }}>
      <main style={{ flex: 1, padding: '2rem' }}>
       <HeroSection />
       <Separator sm="90%" md="70%" lg="50%" />
       <HomeButtons />
      </main>
    </div>
  </div>
);

export default HomePage;
 
