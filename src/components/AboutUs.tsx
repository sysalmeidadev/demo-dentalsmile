import { motion } from 'framer-motion';
import { Heart, ShieldCheck, Smile } from 'lucide-react';

const AboutUs = () => {
  const highlights = [
    { icon: <Heart size={24} className="text-cta" />, title: "Compassionate approach" },
    { icon: <ShieldCheck size={24} className="text-primary" />, title: "Female-owned & Operated" },
    { icon: <Smile size={24} className="text-secondary" />, title: "Patient-centered care" },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image & Decor */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3 scale-105"></div>
            <div className="relative aspect-square md:aspect-[4/3] lg:aspect-square rounded-3xl overflow-hidden shadow-soft bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1590611936760-eeb9bc598548?q=80&w=2670&auto=format&fit=crop" 
                alt="Dr. Divya Shetty" 
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Experience Badge */}
            <div className="absolute -bottom-6 -right-6 lg:bottom-10 lg:-right-10 bg-white p-6 rounded-2xl shadow-soft">
              <div className="text-primary font-heading font-bold text-4xl mb-1">10+</div>
              <div className="text-text/70 text-sm font-medium">Years of Experience<br/>in Austin, TX</div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-heading font-bold text-text mb-6">
              Meet Dr. Divya Shetty
            </h3>
            
            <p className="text-text/80 text-lg mb-6 leading-relaxed font-light">
              As a proud local, female-owned practice, we believe that a visit to the dentist should be a comfortable, empowering experience. Dr. Shetty combines state-of-the-art dental technology with a gentle, compassionate touch.
            </p>
            
            <p className="text-text/80 text-lg mb-10 leading-relaxed font-light">
              We take the time to listen to your concerns, explain all your options, and craft personalized treatment plans that prioritize your long-term health and well-being.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center shadow-sm">
                    {item.icon}
                  </div>
                  <span className="font-medium text-text">{item.title}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Signature_of_John_Hancock.svg" 
                alt="Signature" 
                className="h-12 opacity-40 hover:opacity-80 transition-opacity"
              />
              <p className="text-sm text-text/60 mt-2 font-medium">Dr. Divya Shetty, Lead Dentist</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
