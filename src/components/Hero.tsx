import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-background">
      {/* Soft animated background elements */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] rounded-full bg-primary-light/10 blur-3xl rounded-full" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] rounded-full bg-cta/10 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-soft text-primary font-medium text-sm mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cta opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cta"></span>
              </span>
              Accepting New Patients in Austin, TX
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-text leading-tight mb-6">
              Welcome to Dental Smiles in <span className="text-primary relative inline-block">Austin, TX
                <svg className="absolute -bottom-2 w-full h-3 text-primary-light/50" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0 15 Q 50 0 100 15" stroke="currentColor" fill="none" strokeWidth="4" />
                </svg>
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-text/80 mb-8 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              We provide whole-family care designed to build smiles for a lifetime. Experience a compassionate, state-of-the-art environment where your comfort comes first.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a 
                href="#book"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full font-semibold transition-all shadow-[0_4px_14px_0_rgba(8,145,178,0.39)] hover:shadow-[0_6px_20px_rgba(8,145,178,0.23)] hover:-translate-y-0.5 text-lg"
              >
                <Calendar size={20} />
                <span>Book an Appointment</span>
              </a>
              <a 
                href="#services"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-text hover:text-primary px-8 py-4 rounded-full font-semibold transition-all shadow-soft group hover:-translate-y-0.5 text-lg"
              >
                <span>Our Services</span>
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
            <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm font-medium text-text/70">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Patient" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p>Trusted by 1000+ families</p>
            </div>
          </motion.div>

          {/* Hero Image / Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative lg:ml-auto w-full max-w-lg mx-auto"
          >
            {/* Soft UI Container for the image */}
            <div className="relative rounded-3xl p-4 bg-white shadow-soft">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-light to-primary opacity-30 blur rounded-3xl"></div>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-gray-100">
                {/* Fallback image if actual is missing, but using a placeholder matching the vibe */}
                <img 
                  src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2574&auto=format&fit=crop" 
                  alt="Modern Dental Clinic" 
                  className="w-full h-full object-cover"
                />
                
                {/* Floating Badge */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-cta">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-text">Top Rated</h3>
                    <p className="text-sm text-text/70">5.0 ⭐ on Google Reviews</p>
                  </div>
                </motion.div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary-light/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cta/20 rounded-full blur-xl"></div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;
