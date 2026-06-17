import { Link } from 'react-router-dom';
import { ArrowRight, Droplets, Lightbulb, Hammer, Blocks, Mountain } from 'lucide-react';

const SERVICES_DATA = [
  {
    id: 'irrigation',
    title: 'Irrigation Systems',
    description: 'Efficient irrigation solutions designed to keep landscapes healthy and thriving. Proper water management protects your investment.',
    icon: Droplets,
    image: 'https://i.ibb.co/PZfS6wP1/d69ff212f075f083a09f499eb019b995.jpg',
  },
  {
    id: 'lighting',
    title: 'Outdoor Lighting',
    description: 'Enhance beauty, visibility, and security with professionally installed outdoor lighting. Extend the usability of your outdoor spaces into the evening.',
    icon: Lightbulb,
    image: 'https://i.ibb.co/N6SnPjW6/164977c0ed8e8fdd9b0ef245e21de991.jpg',
  },
  {
    id: 'concrete',
    title: 'Concrete Installation',
    description: 'Durable concrete solutions for patios, walkways, driveways, and outdoor living spaces. We ensure proper grading and finishing for long-lasting results.',
    icon: Hammer,
    image: 'https://i.ibb.co/vvQmPgPG/e00dbc0807dcc7d7dbf58f5ba92c696b.jpg',
  },
  {
    id: 'pavers',
    title: 'Paver Installation',
    description: 'Custom paver patios, pathways, and hardscape features designed to elevate curb appeal. Choose from a wide variety of styles and colors.',
    icon: Blocks,
    image: 'https://i.ibb.co/B2gcs1Ws/ef15c697a1da1128c407df6821b58d02.jpg',
  },
  {
    id: 'retaining-walls',
    title: 'Retaining Walls',
    description: 'Strong, attractive retaining wall systems built for both functionality and aesthetics. Prevent erosion while adding dimension to your landscape.',
    icon: Mountain,
    image: 'https://i.ibb.co/81g6QTD/95a82d9ec1d2abd504226b5a93db95f4.jpg',
  }
];

export function Services() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-charcoal py-24 px-6 text-center">
        <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Expertise</span>
        <h1 className="text-4xl md:text-5xl font-heading font-light italic text-white mb-6">Our Services</h1>
        <div className="w-16 h-[2px] bg-gold mx-auto" />
      </section>

      <section className="py-24 bg-stone-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_DATA.map((service) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="bg-white rounded-none border-b border-stone-200 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 group">
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-transparent transition-colors duration-300" />
                    <div className="absolute top-0 right-0 bg-white p-4 shadow-md rounded-none">
                      <Icon className="w-6 h-6 text-gold" />
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-heading font-light italic mb-4 text-charcoal group-hover:text-forest transition-colors">{service.title}</h3>
                    <p className="text-stone-500 leading-relaxed mb-6 text-sm">
                      {service.description}
                    </p>
                    <Link to="/contact" className="inline-flex items-center gap-2 font-bold text-[10px] uppercase tracking-[0.2em] text-forest hover:text-gold transition-colors">
                      Request Estimate <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center border-y border-stone-200 py-16">
          <h2 className="text-3xl md:text-4xl font-heading font-light italic mb-6 text-charcoal">Have a Custom Project in Mind?</h2>
          <p className="text-stone-500 mb-8 text-lg">Contact us today to discuss your vision and see how we can help bring it to life.</p>
          <Link to="/contact" className="bg-forest hover:bg-forest-light text-white px-8 py-5 rounded-none font-bold text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-forest/20 transition-all inline-block">
            Contact GA Outdoor Services
          </Link>
        </div>
      </section>
    </div>
  );
}
