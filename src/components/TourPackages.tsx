import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Star, Clock, Users } from 'lucide-react';
import BookingModal from './BookingModal';

const TourPackages = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedPackage, setSelectedPackage] = React.useState<{
    title: string;
    price: string;
    id: number;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const packages = [
    {
      id: 1,
      title: "Evening Desert Safari",
      price: "From AED 250",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=600",
      highlights: ["Dune Bashing", "Camel Ride", "Live Entertainment", "BBQ Dinner"],
      duration: "6 hours",
      groupSize: "Up to 6 people",
      rating: 4.9
    },
    {
      id: 2,
      title: "Morning Desert Safari",
      price: "From AED 180",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=600",
      highlights: ["Dune Bashing", "Sandboarding", "Camel Ride", "Refreshments"],
      duration: "4 hours",
      groupSize: "Up to 6 people",
      rating: 4.8
    },
    {
      id: 3,
      title: "Overnight Desert Safari",
      price: "From AED 450",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=600",
      highlights: ["Camping", "Star Gazing", "Traditional Breakfast", "Desert Activities"],
      duration: "15 hours",
      groupSize: "Up to 4 people",
      rating: 4.9
    },
    {
      id: 4,
      title: "Private Desert Safari",
      price: "From AED 800",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=600",
      highlights: ["Private Vehicle", "Personal Guide", "Luxury Dining", "Exclusive Experience"],
      duration: "8 hours",
      groupSize: "Up to 8 people",
      rating: 5.0
    },
    {
      id: 5,
      title: "Quad Biking Safari",
      price: "From AED 320",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=600",
      highlights: ["Quad Biking", "Dune Bashing", "Desert Camp", "Traditional Meal"],
      duration: "5 hours",
      groupSize: "Up to 4 people",
      rating: 4.7
    },
    {
      id: 6,
      title: "Luxury Desert Experience",
      price: "From AED 1200",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=600",
      highlights: ["Luxury Transportation", "Fine Dining", "Premium Activities", "Spa Services"],
      duration: "10 hours",
      groupSize: "Up to 6 people",
      rating: 5.0
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleBookNow = (pkg: typeof packages[0]) => {
    setSelectedPackage({
      title: pkg.title,
      price: pkg.price,
      id: pkg.id
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPackage(null);
  };

  return (
    <section id="packages" className="py-20 bg-gradient-to-b from-stone-50 to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold text-amber-800 mb-4"
            style={{ fontFamily: 'Playfair Display' }}
          >
            Desert Safari Packages
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Choose from our carefully curated desert safari experiences, each designed to create unforgettable memories in the heart of Dubai's golden dunes.
          </p>
        </div>

        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft size={20} className="text-amber-600" />
          </button>
          
          <button
            onClick={() => scroll('right')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronRight size={20} className="text-amber-600" />
          </button>

          {/* Packages Grid */}
          <div
            ref={scrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4 px-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="relative">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {pkg.price}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'Playfair Display' }}>
                    {pkg.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock size={16} className="mr-1" />
                      {pkg.duration}
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-1" />
                      {pkg.groupSize}
                    </div>
                    <div className="flex items-center">
                      <Star size={16} className="mr-1 text-amber-500" />
                      {pkg.rating}
                    </div>
                  </div>
                  
                  <ul className="space-y-2 mb-6">
                    {pkg.highlights.map((highlight, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mr-3"></div>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => handleBookNow(pkg)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selectedPackage={selectedPackage}
      />
    </section>
  );
};

export default TourPackages;