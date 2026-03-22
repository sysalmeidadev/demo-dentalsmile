import { motion } from 'framer-motion';
import { CheckCircle2, Shield, HeartHandshake } from 'lucide-react';

const FinancialOptions = () => {
  return (
    <section id="insurance" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-background rounded-[40px] p-8 md:p-12 lg:p-16 relative overflow-hidden shadow-soft">
          
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-cta/5 rounded-full blur-3xl -ml-20 -mb-20"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Care For The Whole Community</h2>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-text mb-6">
                Transparent & Accessible Financial Options
              </h3>
              <p className="text-text/80 text-lg mb-8 leading-relaxed font-light">
                We believe everyone deserves a healthy smile. Dental Smiles works with you to maximize your benefits and explicitly transparent pricing so there are never any surprises.
              </p>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start">
                  <Shield className="w-6 h-6 text-cta flex-shrink-0 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-text">Most Major PPO Plans Accepted</h4>
                    <p className="text-sm font-light text-text/70 mt-1">We'll verify your benefits and handle the claims process for you.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <HeartHandshake className="w-6 h-6 text-primary flex-shrink-0 mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-text">In-House Membership Plan</h4>
                    <p className="text-sm font-light text-text/70 mt-1">No insurance? No problem. Enjoy preventive care and exclusive discounts via our custom membership.</p>
                  </div>
                </li>
              </ul>
              
              <button className="bg-white text-text hover:text-primary border border-gray-200 hover:border-primary/30 px-6 py-3 rounded-full font-semibold transition-all shadow-sm flex items-center gap-2 group">
                View Accepted Insurances
              </button>
            </motion.div>
            
            <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-heading font-bold text-text">Membership Plan</h3>
              </div>
              
              <div className="mb-6">
                <span className="text-4xl font-bold text-text">$29</span>
                <span className="text-text/60 font-medium">/month</span>
                <p className="text-sm text-text/60 mt-2">Billed annually. Covers your preventive basics.</p>
              </div>
              
              <div className="space-y-3 mb-8">
                {['2 Professional Cleanings/Yr', 'Doctor Exams & X-Rays', '1 Emergency Exam', '15% Off Other Treatments'].map((feature, i) => (
                  <div key={i} className="flex items-center text-text/80">
                    <CheckCircle2 className="w-5 h-5 text-cta mr-3 flex-shrink-0" />
                    <span className="font-light">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="w-full bg-primary hover:bg-primary-light text-white px-6 py-4 rounded-xl font-semibold transition-colors shadow-soft">
                Join our Membership
              </button>
            </motion.div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialOptions;
