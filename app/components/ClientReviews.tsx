"use client";

import React from 'react';
import { Star } from 'lucide-react'; 

const ClientReviews = () => {
  const reviews = [
    {
      id: 1,
      name: "Jenny Wilson",
      image: "/images/jenny.png", 
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      rating: 4
    },
    {
      id: 2,
      name: "Esther Howard",
      image: "/images/esther.png", 
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      rating: 4,
      isCenter: true 
    },
    {
      id: 3,
      name: "Robert Fox",
      image: "/images/robert.png",
      text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      rating: 4
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-6">
          Check Our Clients <span className="text-[#f0436d]">Review</span>
        </h2>
        <p className="text-gray-500 max-w-3xl mx-auto text-lg leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
      </div>

      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
        {reviews.map((review) => (
          <div 
            key={review.id}
            className={`bg-[#f8f9fa] rounded-[30px] p-8 transition-all duration-300 hover:shadow-2xl flex flex-col md:flex-row gap-6 items-center md:items-start ${
              review.isCenter ? 'bg-white shadow-xl scale-105 border border-pink-50' : ''
            }`}
          >
            
            <div className="relative flex-shrink-0">
               <div className={`w-24 h-24 rounded-full overflow-hidden border-4 ${review.isCenter ? 'border-yellow-400' : 'border-blue-400'}`}>
                  <img 
                    src={review.image} 
                    alt={review.name}
                    className="w-full h-full object-cover"
                  />
               </div>
            </div>

            
            <div className="text-center md:text-left">
              <h4 className="text-xl font-bold text-[#1a1a1a] mb-2">{review.name}</h4>
              <p className="text-gray-500 text-sm leading-relaxed mb-4">
                {review.text}
              </p>
              
              
              <div className="flex justify-center md:justify-start gap-1">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ClientReviews;