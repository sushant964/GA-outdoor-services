import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

export function Contact() {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Page Header */}
      <section className="bg-charcoal py-24 px-6 text-center">
        <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px] mb-4 block">Schedule Inquiry</span>
        <h1 className="text-4xl md:text-5xl font-heading font-light italic text-white mb-4">Let's Bring Your Outdoor Vision To Life</h1>
        <p className="text-stone-300 max-w-2xl mx-auto mb-8 text-lg font-light">
          Contact GA Outdoor Services today for a free estimate and consultation.
        </p>
        <div className="w-16 h-[2px] bg-gold mx-auto" />
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        
        {/* Contact Info & Details */}
        <div>
          <h2 className="text-3xl font-heading font-light italic text-charcoal mb-8">Get In Touch</h2>
          
          <div className="space-y-8 mb-12">
            <a href="tel:+17147570759" className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-none bg-stone-light flex items-center justify-center border border-transparent group-hover:border-gold transition-colors">
                <Phone className="w-5 h-5 text-gold" />
              </div>
              <div>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-wider mb-1">Call Us</p>
                <p className="text-xl font-medium text-charcoal">+1 714-757-0759</p>
              </div>
            </a>

            <a href="mailto:gaoutdoorservices1@outlook.com" className="flex items-start gap-4 group">
              <div className="w-12 h-12 rounded-none bg-stone-light flex items-center justify-center border border-transparent group-hover:border-gold transition-colors">
                <Mail className="w-5 h-5 text-gold" />
              </div>
              <div>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-wider mb-1">Email Us</p>
                <p className="text-lg font-medium text-charcoal break-all">gaoutdoorservices1@outlook.com</p>
              </div>
            </a>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-none bg-stone-light flex items-center justify-center">
                <MapPin className="w-5 h-5 text-gold" />
              </div>
              <div>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-wider mb-1">Location</p>
                <p className="text-lg font-medium text-charcoal">Woodstock, Georgia 30189</p>
                <p className="text-stone-500 mt-1">Providing services to Woodstock and surrounding areas.</p>
              </div>
            </div>
          </div>

          <div className="bg-charcoal min-h-[240px] rounded-none p-8 text-white relative overflow-hidden border-l-2 border-gold">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
             <div className="relative z-10">
                <h3 className="text-2xl font-heading font-light italic mb-4">Follow Us</h3>
                <p className="text-stone-400 mb-6 max-w-[280px] font-light">Stay updated with our latest projects and outdoor inspiration.</p>
                <a href="https://www.instagram.com/gaoutdoor_servicesga" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-transparent border border-white/20 text-white px-6 py-3 rounded-none font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-white hover:text-charcoal transition-colors">
                  <Instagram className="w-4 h-4" />
                  Instagram
                </a>
             </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-stone-light p-8 md:p-10 rounded-none shadow-xl border border-stone-200">
          <h2 className="text-2xl font-heading font-light italic text-charcoal mb-8">Request A Free Estimate</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-widest text-charcoal">Full Name</label>
                <input type="text" id="name" className="w-full bg-white border border-stone-200 px-4 py-3 rounded-none focus:outline-none focus:border-charcoal focus:ring-1 focus:ring-charcoal transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-widest text-charcoal">Phone Number</label>
                <input type="tel" id="phone" className="w-full bg-white border border-stone-200 px-4 py-3 rounded-none focus:outline-none focus:border-charcoal focus:ring-1 focus:ring-charcoal transition-colors" placeholder="(555) 123-4567" />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-widest text-charcoal">Email Address</label>
              <input type="email" id="email" className="w-full bg-white border border-stone-200 px-4 py-3 rounded-none focus:outline-none focus:border-charcoal focus:ring-1 focus:ring-charcoal transition-colors" placeholder="john@example.com" />
            </div>

            <div className="space-y-2">
              <label htmlFor="service" className="text-[10px] font-bold uppercase tracking-widest text-charcoal">Service Needed</label>
              <select id="service" className="w-full bg-white border border-stone-200 px-4 py-3 rounded-none focus:outline-none focus:border-charcoal focus:ring-1 focus:ring-charcoal transition-colors appearance-none">
                <option value="">Select a service...</option>
                <option value="irrigation">Irrigation Systems</option>
                <option value="lighting">Outdoor Lighting</option>
                <option value="concrete">Concrete Installation</option>
                <option value="pavers">Paver Installation</option>
                <option value="retaining-walls">Retaining Walls</option>
                <option value="other">Other / Multi-Service</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-widest text-charcoal">Project Details</label>
              <textarea id="message" rows={4} className="w-full bg-white border border-stone-200 px-4 py-3 rounded-none focus:outline-none focus:border-charcoal focus:ring-1 focus:ring-charcoal transition-colors resize-none" placeholder="Tell us about your outdoor vision..."></textarea>
            </div>

            <button type="submit" className="w-full bg-forest hover:bg-forest-light text-white font-bold text-[10px] uppercase tracking-[0.2em] py-5 rounded-none transition-all shadow-xl shadow-forest/20 mt-4 h-auto">
              Send Message
            </button>
          </form>
        </div>

      </section>
    </div>
  );
}
