import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const SocialProof = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Austin Resident",
      content: "Dr. Shetty is phenomenal. I've always had anxiety about the dentist, but her calming presence and explain-everything approach completely changed my experience. The clinic feels like a spa!",
      image: "https://i.pravatar.cc/150?img=47"
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Local Business Owner",
      content: "Finding a family dentist in Austin that truly cares is tough. Dental Smiles got my whole family in quickly, handled our insurance seamlessly, and the kids actually liked it. 5 stars all the way.",
      image: "https://i.pravatar.cc/150?img=11"
    },
    {
      id: 3,
      name: "Olivia Martinez",
      role: "Tech Professional",
      content: "I chipped a tooth right before a huge presentation. They squeezed me in for an emergency visit and fixed it flawlessly within an hour. The technology they use here is seriously next level.",
      image: "https://i.pravatar.cc/150?img=20"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-3">Patient Stories</h2>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-text mb-6">
            Loved by the Austin Community
          </h3>
          <p className="text-text/70 text-lg font-light">
            Don't just take our word for it. Here is what your neighbors have to say about their experience at Dental Smiles.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-white rounded-[32px] p-8 shadow-soft relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-primary/10 rotate-180" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-cta text-cta" />
                ))}
              </div>
              
              <p className="text-text/80 font-light italic leading-relaxed mb-8 relative z-10">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-background"
                />
                <div>
                  <h4 className="font-bold text-text font-heading">{testimonial.name}</h4>
                  <p className="text-sm text-text/60 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
