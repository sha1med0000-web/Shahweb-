/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Users, 
  ChevronRight, 
  Coffee, 
  Utensils, 
  Star,
  ExternalLink,
  ArrowUp
} from "lucide-react";
import { MENU_ITEMS, REVIEWS, MenuItem } from "./types";
import { useState, useEffect } from "react";

const VegIcon = () => (
  <div className="w-3 h-3 border border-green-600 flex items-center justify-center p-[1px]">
    <div className="w-full h-full bg-green-600 rounded-full" />
  </div>
);

const NonVegIcon = () => (
  <div className="w-3 h-3 border border-red-600 flex items-center justify-center p-[1px]">
    <div className="w-full h-full bg-red-600 rounded-full" />
  </div>
);

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const categories = Array.from(new Set(MENU_ITEMS.map(item => item.category)));

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCall = () => {
    window.location.href = "tel:+916900050500";
  };

  const handleVisit = () => {
    window.open("https://maps.google.com/?q=Café+7+Bormotoria+Guwahati", "_blank");
  };

  return (
    <div className="min-h-screen pb-24 selection:bg-cafe-accent selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-cafe-bg/80 backdrop-blur-md border-b border-cafe-ink/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-cafe-ink text-cafe-bg rounded-full flex items-center justify-center font-serif text-xl font-bold">
              7
            </div>
            <span className="font-serif text-2xl font-semibold tracking-tight">Café 7</span>
          </div>
          <button 
            onClick={handleCall}
            className="bg-cafe-accent text-white px-5 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Phone size={16} />
            <span className="hidden sm:inline">Call Now</span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/cafe7-food/1920/1080?brightness=0.6" 
            alt="Café 7 Fusion Food" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
              Guwahati's Best <br />
              <span className="italic">Fusion Hangout.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 font-light max-w-lg">
              Experience a soothing, uncomplicated vibe with top-notch hygiene and budget-friendly fusion delicacies.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-cafe-ink px-8 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-cafe-bg transition-colors"
              >
                Explore Menu
                <ChevronRight size={18} />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-cafe-ink text-cafe-bg py-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center gap-2">
            <Clock size={20} className="opacity-60" />
            <span className="text-xs uppercase tracking-widest opacity-60 font-medium">Hours</span>
            <span className="text-sm">11:30 AM – 10:00 PM</span>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <Users size={20} className="opacity-60" />
            <span className="text-xs uppercase tracking-widest opacity-60 font-medium">Cost for Two</span>
            <span className="text-sm">₹450 – ₹900</span>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <MapPin size={20} className="opacity-60" />
            <span className="text-xs uppercase tracking-widest opacity-60 font-medium">Location</span>
            <span className="text-sm">Bormotoria, Guwahati</span>
          </div>
          <div className="flex flex-col items-center text-center gap-2">
            <Coffee size={20} className="opacity-60" />
            <span className="text-xs uppercase tracking-widest opacity-60 font-medium">Specialty</span>
            <span className="text-sm">Fusion & Coffee</span>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">The Menu</h2>
          <div className="w-12 h-1 bg-cafe-accent mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {categories.map((category) => (
            <div key={category} className="space-y-6">
              <h3 className="font-serif text-2xl border-b border-cafe-ink/10 pb-2 flex items-center gap-3">
                {category === 'Starters' && <Utensils size={20} className="text-cafe-accent" />}
                {category === 'Soups' && <Utensils size={20} className="text-cafe-accent" />}
                {category === 'Beverages' && <Coffee size={20} className="text-cafe-accent" />}
                {category === 'Cafe Favorites' && <Star size={20} className="text-cafe-accent" />}
                {category}
              </h3>
              <div className="space-y-4">
                {MENU_ITEMS.filter(item => item.category === category).map((item, idx) => (
                  <div key={idx} className="flex justify-between items-start group">
                    <div className="flex gap-3">
                      <div className="mt-1">
                        {item.isVeg ? <VegIcon /> : <NonVegIcon />}
                      </div>
                      <div>
                        <h4 className="font-medium group-hover:text-cafe-accent transition-colors">{item.name}</h4>
                        {item.isSeasonal && <span className="text-[10px] uppercase tracking-tighter text-cafe-accent font-bold">Seasonal</span>}
                      </div>
                    </div>
                    <div className="flex-grow border-b border-dotted border-cafe-ink/20 mx-4 mb-1" />
                    <span className="font-serif font-medium">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-cafe-ink text-cafe-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl mb-4">Gallery</h2>
            <p className="opacity-60 italic">A glimpse into our fusion world</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img src="https://picsum.photos/seed/cafe7-1/600/600" alt="Cafe 7 Interior" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img src="https://picsum.photos/seed/cafe7-2/600/600" alt="Cafe 7 Food" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img src="https://picsum.photos/seed/cafe7-3/600/600" alt="Cafe 7 Coffee" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img src="https://picsum.photos/seed/cafe7-4/600/600" alt="Cafe 7 Vibe" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-cafe-accent/5 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl mb-4">What Our Guests Say</h2>
            <p className="text-cafe-ink/60 italic">Social proof from our community</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-cafe-ink/5 relative"
              >
                <div className="absolute -top-4 left-8 w-8 h-8 bg-cafe-accent text-white rounded-full flex items-center justify-center">
                  <Star size={14} fill="currentColor" />
                </div>
                <p className="font-serif text-lg leading-relaxed text-cafe-ink/80 italic">
                  "{review.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-cafe-accent/10 rounded-2xl flex items-center justify-center">
              <Star className="text-cafe-accent" size={24} />
            </div>
            <h3 className="font-serif text-2xl">Quality First</h3>
            <p className="text-cafe-ink/60 leading-relaxed">
              We focus on premium ingredients and top-notch hygiene. Our Darjeeling tea and coffee are sourced from the finest estates.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-cafe-accent/10 rounded-2xl flex items-center justify-center">
              <Users className="text-cafe-accent" size={24} />
            </div>
            <h3 className="font-serif text-2xl">Youthful Vibe</h3>
            <p className="text-cafe-ink/60 leading-relaxed">
              A favorite hangout point among students and youth in Guwahati. Simple furniture and white walls create a soothing atmosphere.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-12 h-12 bg-cafe-accent/10 rounded-2xl flex items-center justify-center">
              <Utensils className="text-cafe-accent" size={24} />
            </div>
            <h3 className="font-serif text-2xl">Budget Friendly</h3>
            <p className="text-cafe-ink/60 leading-relaxed">
              Great food shouldn't break the bank. We offer a premium fusion experience at prices that are accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="font-serif text-4xl mb-6">Find Us</h2>
              <p className="text-lg text-cafe-ink/70 mb-8">
                Located in the heart of Bormotoria, Guwahati. Visit us for a soothing experience.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-cafe-ink/5 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-cafe-accent" />
                </div>
                <div>
                  <h4 className="font-bold">Address</h4>
                  <p className="text-cafe-ink/60">Maya Path 1A, Bormotoria, Guwahati, Assam 781022</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-cafe-ink/5 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="text-cafe-accent" />
                </div>
                <div>
                  <h4 className="font-bold">Operating Hours</h4>
                  <p className="text-cafe-ink/60">11:30 AM – 10:00 PM (Every Day)</p>
                </div>
              </div>
            </div>

            <button 
              onClick={handleVisit}
              className="inline-flex items-center gap-2 text-cafe-accent font-bold hover:underline"
            >
              Open in Google Maps <ExternalLink size={16} />
            </button>
          </div>
          
          <div className="h-[400px] rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3581.385433602482!2d91.7915!3d26.1515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x375a593333333333%3A0x3333333333333333!2sCaf%C3%A9%207!5e0!3m2!1sen!2sin!4v1625555555555!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Café 7 Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 pointer-events-none">
        <div className="max-w-md mx-auto flex gap-3 pointer-events-auto">
          <button 
            onClick={handleCall}
            className="flex-1 bg-cafe-ink text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <Phone size={20} />
            CALL NOW
          </button>
          <button 
            onClick={handleVisit}
            className="flex-1 bg-cafe-accent text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <MapPin size={20} />
            VISIT US
          </button>
        </div>
      </div>

      {/* Back to Top */}
      {showBackToTop && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 z-50 w-12 h-12 bg-white border border-cafe-ink/10 text-cafe-ink rounded-full shadow-lg flex items-center justify-center hover:bg-cafe-bg transition-colors"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}

      {/* Footer Info */}
      <footer className="bg-cafe-ink text-cafe-bg/40 py-12 text-center text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} Café 7. Guwahati's Best Fusion Hangout.</p>
        <p className="mt-2">Maya Path 1A, Bormotoria, Guwahati, Assam 781022</p>
      </footer>
    </div>
  );
}
