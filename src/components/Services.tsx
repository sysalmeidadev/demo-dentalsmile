import { motion } from 'framer-motion';
import { Sparkles, Activity, ShieldAlert, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Routine Dental Cleanings",
      description: "Preventative care to keep your smile bright and healthy. Includes professional plaque removal and polishing.",
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      bgIcon: "bg-primary/10",
    },
    {
      id: 2,
      title: "Digital X-Rays",
      description: "State-of-the-art low-radiation imaging for precise, instant diagnostics and customized treatment planning.",
      icon: <Activity className="w-8 h-8 text-secondary" />,
      bgIcon: "bg-secondary/10",
    },
    {
      id: 3,
      title: "Fast Emergency Resolution",
      description: "Same-day appointments for severe toothaches, broken teeth, or other urgent dental situations.",
      icon: <ShieldAlert className="w-8 h-8 text-cta" />,
      bgIcon: "bg-cta/10",
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as any }
    }
  };

  return (
    <section id="services" className="py-24 bg-background relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-text mb-6">
            Comprehensive Care for Your Smile
          </h3>
          <p className="text-text/70 text-lg font-light">
            From routine checkups to urgent fixes, we offer a full spectrum of dental solutions in a relaxing, state-of-the-art environment.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div 
              key={service.id}
              variants={cardVariants}
              className="group bg-white rounded-3xl p-8 shadow-soft hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-transparent hover:border-primary/10"
            >
              <div className={`w-16 h-16 rounded-2xl ${service.bgIcon} flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-300`}>
                {service.icon}
              </div>
              <h4 className="text-xl font-heading font-bold text-text mb-3">{service.title}</h4>
              <p className="text-text/70 font-light leading-relaxed mb-6">
                {service.description}
              </p>
              
              <div className="flex items-center text-primary font-medium group-hover:text-primary-light transition-colors">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <a href="#services-all" className="inline-flex items-center justify-center text-text hover:text-primary font-semibold transition-colors">
            View all services
            <ArrowRight className="w-4 h-4 ml-2" />
          </a>
        </div>
        
      </div>
    </section>
  );
};

export default Services;
