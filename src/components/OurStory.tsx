import React from 'react';
import { Award, Users, MapPin, Heart } from 'lucide-react';

const OurStory = () => {
  const stats = [
    { icon: Users, value: "10,000+", label: "Happy Adventurers" },
    { icon: Award, value: "15+", label: "Years of Excellence" },
    { icon: MapPin, value: "50+", label: "Desert Locations" },
    { icon: Heart, value: "98%", label: "Customer Satisfaction" }
  ];

  return (
    <section id="story" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 
              className="text-4xl md:text-5xl font-bold text-amber-800 mb-6"
              style={{ fontFamily: 'Playfair Display' }}
            >
              Our Desert Safari Legacy
            </h2>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded in 2010, Desert Dreams has been the premier destination for authentic desert safari experiences in Dubai. 
              We've hosted over 10,000 adventurers from around the world, creating unforgettable memories in the heart of the Arabian desert.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              Our passion for the desert runs deep, and we're committed to sharing its magic with every guest. From thrilling dune bashing 
              to serene camel rides under the stars, we craft experiences that connect you with the timeless beauty of the desert.
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              With our expert guides, luxury vehicles, and authentic Bedouin hospitality, we don't just offer tours – we create lifelong memories 
              that will stay with you forever.
            </p>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Desert Safari Team"
              className="w-full h-96 object-cover rounded-xl shadow-xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-xl"></div>
            
            {/* Overlay Badge */}
            <div className="absolute bottom-6 left-6 bg-amber-600 text-white px-4 py-2 rounded-lg">
              <p className="text-sm font-semibold">Since 2010</p>
              <p className="text-xs">Trusted by thousands</p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                <div className="bg-amber-100 p-4 rounded-full">
                  <stat.icon size={32} className="text-amber-600" />
                </div>
              </div>
              <div className="text-3xl font-bold text-amber-800 mb-2" style={{ fontFamily: 'Playfair Display' }}>
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStory;