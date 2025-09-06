import React from 'react';
import { Star, Clock, Users, Check } from 'lucide-react';
import BookingModal from './BookingModal';

const ExclusivePackages = () => {
  const [selectedPackage, setSelectedPackage] = React.useState<{
    title: string;
    price: string;
    id: number;
  } | null>(null);
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  const packages = [
    {
      id: 1,
      title: "Premium Evening Safari",
      price: "AED 500",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Experience luxury in the desert with our premium evening safari featuring gourmet dining and exclusive entertainment.",
      inclusions: [
        "Luxury 4x4 vehicle transportation",
        "Professional photography session",
        "Gourmet BBQ dinner with live cooking",
        "Premium beverages and refreshments",
        "Traditional entertainment shows",
        "Exclusive desert camp access"
      ],
      duration: "6 hours",
      rating: 4.9,
      layout: "right"
    },
    {
      id: 2,
      title: "Overnight Desert Camping",
      price: "AED 800",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "Sleep under the stars in our luxurious desert camp and wake up to a magical sunrise over the dunes.",
      inclusions: [
        "Luxury desert camp accommodation",
        "All meals included (dinner & breakfast)",
        "Stargazing with telescope",
        "Traditional Bedouin activities",
        "Desert sunrise experience",
        "Comfortable sleeping arrangements"
      ],
      duration: "15 hours",
      rating: 4.8,
      layout: "left"
    },
    {
      id: 3,
      title: "VIP Private Experience",
      price: "AED 1,200",
      image: "https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=800",
      description: "The ultimate desert safari experience with private guides, luxury amenities, and personalized service.",
      inclusions: [
        "Private luxury vehicle and guide",
        "Personalized itinerary planning",
        "Exclusive desert location access",
        "Private dining experience",
        "Premium activity selection",
        "Dedicated service throughout"
      ],
      duration: "8 hours",
      rating: 5.0,
      layout: "right"
    }
  ];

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
    <section id="exclusive" className="py-20 bg-gradient-to-b from-amber-50 to-stone-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold text-amber-800 mb-4"
            style={{ fontFamily: 'Playfair Display' }}
          >
            Exclusive Desert Experiences
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our premium collection of exclusive desert safari packages, designed for those seeking the ultimate luxury adventure in Dubai's pristine wilderness.
          </p>
        </div>

        <div className="space-y-16">
          {packages.map((pkg, index) => (
            <div key={pkg.id} className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className={`grid md:grid-cols-2 gap-0 ${pkg.layout === 'left' ? 'md:grid-cols-2' : 'md:grid-cols-2'}`}>
                {/* Image */}
                <div className={`relative ${pkg.layout === 'left' ? 'md:order-2' : 'md:order-1'}`}>
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                  
                  {/* Price Badge */}
                  <div className="absolute top-6 right-6 bg-amber-600 text-white px-4 py-2 rounded-full">
                    <span className="text-lg font-bold">{pkg.price}</span>
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
                    <Star className="text-amber-500 mr-1" size={16} />
                    <span className="text-sm font-semibold">{pkg.rating}</span>
                  </div>
                </div>

                {/* Content */}
                <div className={`p-8 md:p-12 ${pkg.layout === 'left' ? 'md:order-1' : 'md:order-2'}`}>
                  <h3 
                    className="text-3xl md:text-4xl font-bold text-amber-800 mb-4"
                    style={{ fontFamily: 'Playfair Display' }}
                  >
                    {pkg.title}
                  </h3>
                  
                  <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock size={16} className="mr-1" />
                      {pkg.duration}
                    </div>
                    <div className="flex items-center">
                      <Users size={16} className="mr-1" />
                      Up to 8 people
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {pkg.description}
                  </p>
                  
                  <div className="space-y-3 mb-8">
                    <h4 className="font-semibold text-gray-800 text-lg">What's Included:</h4>
                    <ul className="space-y-2">
                      {pkg.inclusions.map((inclusion, idx) => (
                        <li key={idx} className="flex items-start">
                          <Check size={16} className="text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-600">{inclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <button 
                    onClick={() => handleBookNow(pkg)}
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-300 hover:scale-105 transform"
                  >
                    Book This Experience
                  </button>
                </div>
              </div>
            </div>
          ))}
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

export default ExclusivePackages;