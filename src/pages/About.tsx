import { CheckCircle2 } from 'lucide-react';

export function About() {
  return (
    <div className="w-full">
      {/* Page Header */}
      <section className="bg-charcoal py-24 px-6 text-center">
        <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Our Story</span>
        <h1 className="text-4xl md:text-5xl font-heading font-light italic text-white mb-6">About Us</h1>
        <div className="w-16 h-[2px] bg-gold mx-auto" />
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-heading font-light mb-8 text-charcoal">
              Built On Quality, <span className="text-forest italic">Reliability & Craftsmanship</span>
            </h2>
            
            <div className="space-y-6 text-stone-500 text-lg leading-relaxed mb-10">
              <p>
                At GA Outdoor Services, we are passionate about helping homeowners create outdoor spaces that are functional, beautiful, and built to last.
              </p>
              <p>
                From irrigation systems and outdoor lighting to concrete, pavers, and retaining walls, we bring experience, precision, and attention to detail to every project.
              </p>
              <p>
                Our goal is to deliver outstanding workmanship and dependable service while helping clients increase the beauty and value of their property in Woodstock and surrounding communities.
              </p>
            </div>

            <div className="bg-stone-light p-8 rounded-none border-l-2 border-gold">
              <h3 className="text-xl font-medium font-heading italic mb-6">Our Core Values</h3>
              <ul className="grid sm:grid-cols-2 gap-4">
                {[
                  'Quality Workmanship',
                  'Reliability',
                  'Integrity',
                  'Customer Satisfaction',
                  'Attention To Detail'
                ].map((value, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-gold font-bold">✔</span>
                    <span className="font-semibold text-xs uppercase tracking-wider text-charcoal">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative h-full min-h-[500px]">
            <img 
              src="https://i.ibb.co/0yXgG22P/618226019-18052771367693927-986023628839127275-n.jpg" 
              alt="GA Outdoor Services Team" 
              className="w-full h-full object-cover rounded-none shadow-xl absolute inset-0"
            />
            <div className="absolute -bottom-8 -left-8 bg-charcoal p-8 shadow-2xl max-w-xs border-l-2 border-gold text-white hidden md:block">
              <p className="text-4xl font-heading font-light italic text-gold mb-2">100%</p>
              <p className="font-bold text-[10px] tracking-[0.2em] uppercase">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
