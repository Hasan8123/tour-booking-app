import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TourPackages from './components/TourPackages';
import OurStory from './components/OurStory';
import ExclusivePackages from './components/ExclusivePackages';
import ClientReviews from './components/ClientReviews';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <TourPackages />
      <OurStory />
      <ExclusivePackages />
      <ClientReviews />
      <Footer />
    </div>
  );
}

export default App;