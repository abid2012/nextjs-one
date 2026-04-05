"use client";

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Is there a free trial available?",
      answer: "Yes, you can try us for free for 30 days. If you want, we'll provide you with a free, personalized 30-minute onboarding call to get you up and running as soon as possible."
    },
    {
      question: "Can I change my plan later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time from your account settings."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Our plans are flexible. You can cancel your subscription at any time without any hidden fees."
    },
    {
      question: "Can other info be added to an invoice?",
      answer: "Yes, you can add your VAT number or any specific billing information to your invoices."
    },
    {
      question: "How does billing work?",
      answer: "We bill monthly or annually depending on your preference. All payments are processed securely."
    },
    {
      question: "How do I change my account email?",
      answer: "You can update your account email directly from the profile settings section of your dashboard."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
            Frequently asked <span className="text-[#f0436d]">questions</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Everything you need to know about the product and billing.
          </p>
        </div>

        
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border-b border-gray-100 last:border-0"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full py-6 flex justify-between items-center text-left group transition-all"
              >
                <span className={`text-lg font-semibold transition-colors ${
                  openIndex === index ? 'text-[#1a1a1a]' : 'text-[#1a1a1a] group-hover:text-[#f0436d]'
                }`}>
                  {faq.question}
                </span>
                
                
                <div className={`flex-shrink-0 ml-4 w-6 h-6 rounded-full border flex items-center justify-center transition-all ${
                  openIndex === index ? 'border-[#f0436d] text-[#f0436d]' : 'border-gray-300 text-gray-400 group-hover:border-[#f0436d] group-hover:text-[#f0436d]'
                }`}>
                  {openIndex === index ? (
                    <Minus className="w-4 h-4" strokeWidth={3} />
                  ) : (
                    <Plus className="w-4 h-4" strokeWidth={3} />
                  )}
                </div>
              </button>

          
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openIndex === index ? 'max-h-40 opacity-100 mb-6' : 'max-h-0 opacity-0'
              }`}>
                <p className="text-gray-500 leading-relaxed text-base">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;