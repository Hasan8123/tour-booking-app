import React, { useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const ClientReviews = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      id: 1,
      name: "Ahmed Al-Rashid",
      location: "Dubai, UAE",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      review: "Best safari experience ever! The guides were amazing and the sunset views were breathtaking. The BBQ dinner was delicious and the entertainment was authentic. Highly recommend to everyone visiting Dubai!"
    },
    {
      id: 2,
      name: "Sarah Johnson",
      location: "London, UK",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      review: "An unforgettable adventure! The dune bashing was thrilling and the camel ride was so peaceful. The desert camp was beautifully set up and the staff went above and beyond to make our experience special."
    },
    {
      id: 3,
      name: "Marco Rossi",
      location: "Milan, Italy",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      review: "Perfect organization and incredible experience! The team was professional and friendly. The desert landscape was stunning and the cultural activities were very engaging. Worth every penny!"
    },
    {
      id: 4,
      name: "Priya Sharma",
      location: "Mumbai, India",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      review: "Magical experience under the stars! The overnight camping was comfortable and the sunrise was absolutely magnificent. The traditional breakfast was a nice touch. Will definitely come back!"
    },
    {
      id: 5,
      name: "David Chen",
      location: "Singapore",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 4,
      review: "Great value for money! The activities were well-organized and the guides were knowledgeable about the desert. The food was excellent and the entertainment was enjoyable. Recommended!"
    },
    {
      id: 6,
      name: "Emma Thompson",
      location: "Sydney, Australia",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      review: "Absolutely amazing! The private safari exceeded all expectations. The personal guide was fantastic and the exclusive dining was superb. A perfect way to experience the Dubai desert!"
    },
    {
      id: 7,
      name: "Hans Mueller",
      location: "Berlin, Germany",
      avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      review: "Exceptional service and unforgettable memories! The quad biking was thrilling and the desert camp atmosphere was authentic. The staff's hospitality was outstanding. Highly recommended!"
    },
    {
      id: 8,
      name: "Fatima Al-Zahra",
      location: "Riyadh, Saudi Arabia",
      avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150",
      rating: 5,
      review: "A wonderful cultural experience! The traditional activities were authentic and the hospitality was warm. The desert beauty and the entertainment made it a perfect family outing."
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

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-stone-50 to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-5xl font-bold text-amber-800 mb-4"
            style={{ fontFamily: 'Playfair Display' }}
          >
            What Our Guests Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it – hear from the thousands of adventurers who have experienced the magic of Dubai's desert with us.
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

          {/* Reviews Grid */}
          <div
            ref={scrollRef}
            className="flex space-x-6 overflow-x-auto scrollbar-hide pb-4 px-12"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {reviews.map((review) => (
              <div
                key={review.id}
                className="flex-shrink-0 w-80 bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                {/* Header */}
                <div className="flex items-center mb-4">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{review.name}</h4>
                    <p className="text-sm text-gray-600">{review.location}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${
                        i < review.rating ? 'text-amber-500 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-gray-600">({review.rating}.0)</span>
                </div>

                {/* Review Text */}
                <p className="text-gray-600 leading-relaxed">
                  "{review.review}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientReviews;