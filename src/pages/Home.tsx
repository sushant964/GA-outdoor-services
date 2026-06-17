import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Droplets, Lightbulb, Hammer, Mountain } from 'lucide-react';

const FEATURED_SERVICES = [
  {
    id: 'irrigation',
    title: 'Irrigation Systems',
    description: 'Efficient irrigation solutions designed to keep landscapes healthy and thriving.',
    icon: Droplets,
    image: 'https://images.unsplash.com/photo-1599839619722-39751411ea63?auto=format&fit=crop&q=80',
  },
  {
    id: 'lighting',
    title: 'Outdoor Lighting',
    description: 'Enhance beauty, visibility, and security with professionally installed outdoor lighting.',
    icon: Lightbulb,
    image: 'https://images.unsplash.com/photo-1582239460596-f6ababeed3ad?auto=format&fit=crop&q=80',
  },
  {
    id: 'concrete',
    title: 'Concrete Installation',
    description: 'Durable concrete solutions for patios, walkways, driveways, and outdoor spaces.',
    icon: Hammer,
    image: 'https://images.unsplash.com/photo-1584824486516-0555a07fc511?auto=format&fit=crop&q=80',
  },
  {
    id: 'retaining-walls',
    title: 'Retaining Walls',
    description: 'Strong, attractive retaining wall systems built for both functionality and aesthetics.',
    icon: Mountain,
    image: 'https://images.unsplash.com/photo-1598228723793-5fc8b72e18eb?auto=format&fit=crop&q=80',
  }
];

const PROCESS_STEPS = [
  { num: '01', title: 'Consultation', desc: 'We discuss your vision, budget, and project requirements.' },
  { num: '02', title: 'Planning & Design', desc: 'Detailed planning and material selection to bring ideas to life.' },
  { num: '03', title: 'Professional Installation', desc: 'Expert execution with precision and high-quality craftsmanship.' },
  { num: '04', title: 'Project Completion', desc: 'Final walkthrough ensuring 100% satisfaction.' },
];

export function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-stone-light overflow-hidden pt-20">
        <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 pt-12 lg:pt-0 z-10"
          >
            <span className="inline-block text-gold font-bold text-xs tracking-[0.3em] uppercase mb-6">Premium Craftsmanship</span>
            <h1 className="text-5xl md:text-7xl lg:text-[82px] font-heading font-light leading-[0.9] text-charcoal mb-8">
              Outdoor Spaces <br className="hidden md:block" /><span className="italic font-normal text-forest">Built To Impress.</span>
            </h1>
            <p className="text-lg text-stone w-full max-w-md leading-relaxed mb-10">
              Professional outdoor construction and landscape improvement services serving Woodstock and surrounding Georgia communities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link
                to="/contact"
                className="bg-forest text-white px-8 py-4 font-bold uppercase text-xs tracking-widest shadow-xl shadow-forest/20 hover:bg-forest-light transition-colors text-center rounded-none"
              >
                Get A Free Estimate
              </Link>
              <Link
                to="/work"
                className="border border-charcoal text-charcoal px-8 py-4 font-bold uppercase text-xs tracking-widest hover:bg-white transition-colors text-center rounded-none bg-transparent"
              >
                View Our Work
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-y-4 gap-x-8 border-t border-stone-300 pt-8">
              {['Professional Craftsmanship', 'Residential Outdoors', 'Reliable Service', 'Premium Results'].map((feature, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-gold">✔</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-charcoal opacity-70">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
          <div className="w-full lg:w-[45%] h-[50vh] lg:h-[80vh] relative">
              <div className="absolute inset-0 bg-charcoal/5 hidden lg:block -right-10 translate-x-10" />
              <img
                src="https://i.ibb.co/5Wt3PMJx/617527577-18052771433693927-3746325154647995366-n.jpg"
                alt="Luxury Backyard"
                className="w-full h-full object-cover shadow-2xl"
              />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white border-b border-stone-200">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Our Advantage</span>
          <h2 className="text-4xl md:text-5xl font-heading font-light italic mb-6 text-charcoal">Why Choose GA Outdoor Services?</h2>
          <p className="text-stone-500 mb-12 leading-relaxed text-lg">
            We bring experience, precision, and attention to detail to every project. Our commitment to using quality materials and delivering outstanding workmanship ensures your outdoor space will stand the test of time.
          </p>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
            {[
              'Experienced Specialists',
              'Attention To Detail',
              'Quality Materials',
              'Reliable Communication',
              'Durable Installations',
              'Customer Satisfaction'
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 bg-stone-light p-4 rounded-none">
                <span className="text-gold font-bold">✔</span>
                <span className="font-semibold text-xs uppercase tracking-wider text-charcoal">{feature}</span>
              </div>
            ))}
          </div>
          <Link to="/about" className="inline-flex items-center gap-2 mt-12 text-xs font-bold uppercase tracking-widest text-forest hover:text-gold transition-colors">
            More about our company <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-charcoal text-white relative">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
            <div>
              <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Our Expertise</span>
              <h2 className="text-4xl md:text-5xl font-heading font-light italic">Premium Services</h2>
            </div>
            <p className="text-stone-400 text-lg max-w-md">We offer comprehensive hardscaping and landscaping solutions to transform your property.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_SERVICES.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white/5 border-l-2 border-transparent hover:border-gold hover:bg-white/10 transition-all duration-300 p-8 flex flex-col justify-between min-h-[300px]"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <Icon className="w-8 h-8 text-gold" />
                      <span className="text-stone-500 font-mono text-sm leading-none">{String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-2xl font-heading font-medium mb-3 text-white">{service.title}</h3>
                    <p className="text-stone-400 group-hover:text-stone-300 text-sm leading-relaxed mb-6 transition-colors">
                      {service.description}
                    </p>
                  </div>
                  <Link to="/services" className="inline-flex items-center gap-2 text-[10px] font-bold text-stone-300 group-hover:text-white transition-colors uppercase tracking-[0.2em]">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-stone-light border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">How We Work</span>
            <h2 className="text-4xl md:text-5xl font-heading font-light italic mb-6 text-charcoal">Our Proven Process</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step, i) => (
              <div key={i} className="relative">
                <div className="text-7xl font-mono font-light text-stone-300 mb-4">{step.num}</div>
                <h4 className="text-lg font-heading font-semibold mb-3 text-forest">{step.title}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{step.desc}</p>
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-[50px] -right-4 w-8 h-[1px] bg-stone-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-light italic text-white mb-8">Ready To Upgrade Your Outdoor Space?</h2>
          <Link 
            to="/contact" 
            className="inline-flex bg-forest hover:bg-forest-light text-white font-bold uppercase text-[10px] tracking-[0.2em] px-10 py-5 rounded-none transition-all shadow-xl shadow-forest/20"
          >
            Request A Free Estimate
          </Link>
        </div>
      </section>

    </div>
  );
}
