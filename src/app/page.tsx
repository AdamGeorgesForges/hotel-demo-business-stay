import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Users, ChevronRight, ArrowRight, Wifi, Coffee, Car, Briefcase, Monitor, UtensilsCrossed, Building2, Star, ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-3">
              <Building2 className="text-blue-900" size={24} />
              <div>
                <span className="text-blue-900 text-lg font-semibold tracking-tight">The Meridian</span>
                <span className="text-slate-400 text-sm font-light"> Houston</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
              {['Rooms', 'Business', 'Dining', 'Location', 'Meetings', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-900 transition-colors duration-200">
                  {item}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:+17135551234" className="hidden md:flex items-center gap-2 text-sm text-slate-500 hover:text-blue-900 transition-colors">
                <Phone size={14} />
                <span>+1 (713) 555-1234</span>
              </a>
              <a href="#book" className="bg-blue-900 text-white px-5 py-2.5 text-sm font-medium hover:bg-blue-800 transition-colors duration--200">
                Reserve
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
            alt="The Meridian Houston exterior at night"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent" />
        </div>
        <div className="relative z-10 max-w-3xl px-6 lg:px-16">
          <div className="inline-flex items-center gap-2 bg-blue-900/40 backdrop-blur-sm border border-blue-400/30 px-4 py-2 mb-8">
            <Star size={12} className="text-blue-400 fill-blue-400" />
            <span className="text-blue-200 text-xs tracking-widest uppercase">Downtown Houston</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-4 leading-tight">
            The Meridian<br />
            <span className="font-light text-blue-200">Houston</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-lg">
            Engineered for the efficient traveler. A full-service business hotel in the heart of Downtown Houston, steps from the convention center.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#book" className="flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 text-sm font-medium hover:bg-blue-700 transition-colors">
              Reserve a Room <ArrowRight size={16} />
            </a>
            <a href="#meetings" className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 text-sm font-medium hover:bg-white/20 transition-colors">
              Book Meeting Space
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-6 right-6 hidden md:flex items-center justify-between text-blue-200/60 text-sm">
          <span>Convention Center — 3 min walk</span>
          <span>George Bush Intercontinental — 22 min</span>
        </div>
      </section>

      {/* Booking Bar */}
      <section id="book" className="bg-slate-50 border-b border-slate-200 py-7">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-500 text-xs font-medium tracking-wide">Check In</label>
              <div className="flex items-center gap-3 bg-white border border-slate-300 px-4 py-3 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <Clock size={15} className="text-slate-400" />
                <input type="date" className="text-sm w-full outline-none text-slate-800" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-500 text-xs font-medium tracking-wide">Check Out</label>
              <div className="flex items-center gap-3 bg-white border border-slate-300 px-4 py-3 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <Clock size={15} className="text-slate-400" />
                <input type="date" className="text-sm w-full outline-none text-slate-800" />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-500 text-xs font-medium tracking-wide">Guests</label>
              <div className="flex items-center gap-3 bg-white border border-slate-300 px-4 py-3 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <Users size={15} className="text-slate-400" />
                <select className="text-sm w-full outline-none text-slate-800 bg-transparent">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4 Guests</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-slate-500 text-xs font-medium tracking-wide">Corporate Code</label>
              <div className="flex items-center gap-3 bg-white border border-slate-300 px-4 py-3 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
                <Briefcase size={15} className="text-slate-400" />
                <input type="text" placeholder="Optional" className="text-sm w-full outline-none text-slate-800 placeholder:text-slate-300" />
              </div>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-blue-900 text-white px-6 py-3.5 text-sm font-medium hover:bg-blue-800 transition-colors">
                Check Availability
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-blue-900 py-6">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { val: "4.8/5", label: "Guest Rating" },
            { val: "12", label: "Meeting Rooms" },
            { val: "3", label: "F&B Outlets" },
            { val: "24/7", label: "Business Center" },
          ].map(({ val, label }) => (
            <div key={label}>
              <div className="text-2xl font-semibold text-white">{val}</div>
              <div className="text-blue-200 text-xs tracking-wide uppercase mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Rooms */}
      <section id="rooms" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-16">
            <div>
              <p className="text-blue-600 tracking-widest uppercase text-xs font-medium mb-3">Accommodations</p>
              <h2 className="text-4xl font-semibold tracking-tight text-slate-900">Rooms & Suites</h2>
            </div>
            <p className="hidden md:block text-slate-500 text-sm max-w-xs">Purpose-built for productive stays. Every room features a dedicated workspace, blackout windows, and ultra-fast Wi-Fi.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'Executive King',
                size: '32 m²',
                view: 'City skyline',
                desc: 'King bed with ergonomic workspace, 55" smart TV, rainfall shower, and blackout curtains.',
                price: 'From $189',
                perks: ['High-speed Wi-Fi', 'USB charging', 'Blackout curtains'],
                img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80'
              },
              {
                name: 'Double Business',
                size: '35 m²',
                view: 'Downtown',
                desc: 'Two double beds with dedicated work zone. Perfect for colleagues or small teams on the move.',
                price: 'From $209',
                perks: ['2 beds', 'Desk setup', 'City view'],
                img: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80'
              },
              {
                name: 'Executive Suite',
                size: '55 m²',
                view: 'Panoramic Houston',
                desc: 'Separate living area, kitchenette, bedroom with king bed, and dedicated conference nook.',
                price: 'From $340',
                perks: ['Living area', 'Kitchenette', 'Conference nook'],
                img: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80'
              },
              {
                name: 'The Boardroom',
                size: '80 m²',
                view: 'Convention district',
                desc: 'Hospitality suite with private meeting room for 12, concierge service, and butler quarters.',
                price: 'From $580',
                perks: ['Private meeting room', 'Butler service', 'Boardroom for 12'],
                img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80'
              },
            ].map((room) => (
              <div key={room.name} className="border border-slate-200 hover:border-blue-300 transition-all duration-300 group">
                <div className="relative h-52 overflow-hidden">
                  <Image src={room.img} alt={room.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 text-xs font-medium text-slate-800">{room.size}</div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={12} className="text-blue-500" />
                    <span className="text-slate-400 text-xs">{room.view}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{room.name}</h3>
                  <p className="text-slate-500 text-sm mb-4 leading-relaxed">{room.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.perks.map((perk) => (
                      <span key={perk} className="bg-slate-100 text-slate-600 text-xs px-2 py-1">{perk}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                    <span className="text-blue-900 font-semibold">{room.price}<span className="text-slate-400 text-xs font-normal"> / night</span></span>
                    <a href="#book" className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-900 transition-colors">
                      Reserve <ChevronRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Amenities */}
      <section id="business" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-600 tracking-widest uppercase text-xs font-medium mb-3">Built for Work</p>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-900 mb-4">Business Amenities</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Every amenity designed to eliminate friction and keep you productive — whether you are closing deals or clearing a to-do list.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Monitor, name: '12 Meeting Rooms', desc: 'Flexible configurations from 4 to 200 guests. AV equipment, video conferencing, and daily refreshments included.', size: '2,400 sq ft total' },
              { icon: Wifi, name: 'Ultra-Fast Wi-Fi', desc: '950 Mbps dedicated fiber. Free for all guests. Secure corporate VLAN available. Coverage in every room, meeting room, and public space.', size: '950 Mbps dedicated' },
              { icon: Building2, name: 'Business Center', desc: '24/7 access with printing, scanning, courier services, and binding. Dedicated IT support on-site 7am–9pm daily.', size: '24/7 access' },
              { icon: Car, name: 'Airport Shuttle', desc: 'Complimentary scheduled transfers to George Bush Intercontinental and Hobby airports. Private car service on request.', size: 'Scheduled runs daily' },
              { icon: Coffee, name: 'Executive Lounge', desc: 'Complimentary breakfast, evening drinks, and snacks for Executive Level guests. Dedicated check-in and checkout service.', size: 'Floor 14 exclusive' },
              { icon: Briefcase, name: 'Corporate Programs', desc: 'Negotiated rates for frequent travelers, meeting group housing blocks, and extended stay agreements. Dedicated account manager.', size: 'Volume discounts' },
            ].map(({ icon: Icon, name, desc, size }) => (
              <div key={name} className="bg-white border border-slate-200 p-8 hover:border-blue-300 transition-all duration-300">
                <div className="w-12 h-12 bg-blue-900 flex items-center justify-center mb-5">
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{desc}</p>
                <span className="text-blue-600 text-xs font-medium">{size}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dining */}
      <section id="dining" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 tracking-widest uppercase text-xs font-medium mb-3">Dining</p>
              <h2 className="text-4xl font-semibold tracking-tight text-slate-900 mb-6">Three Restaurants,<br />One Address</h2>
              <div className="space-y-8">
                {[
                  { name: 'The Reserve', cuisine: 'Steakhouse', desc: 'Prime cuts, extensive wine list, and a private dining room for 20. Open for dinner Tuesday through Saturday.', hours: '5pm – 10:30pm' },
                  { name: 'Grounds Cafe', cuisine: 'All-Day Dining', desc: 'Houston-grown coffee, grab-and-go breakfast, and hearty lunch plates. Open from 6:30am daily.', hours: '6:30am – 8pm' },
                  { name: 'The Perch', cuisine: 'Rooftop Bar', desc: 'Skyline views of Downtown Houston, craft cocktails, seasonal small plates. Open Thursday through Sunday evenings.', hours: 'Thu–Sun 5pm– midnight' },
                ].map(({ name, cuisine, desc, hours }) => (
                  <div key={name} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-slate-100 flex items-center justify-center text-slate-400">
                      <UtensilsCrossed size={20} />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-semibold">{name}</h3>
                        <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5">{cuisine}</span>
                      </div>
                      <p className="text-slate-500 text-sm mb-1">{desc}</p>
                      <p className="text-slate-400 text-xs">{hours}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-[500px] overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80" alt="The Reserve restaurant" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section id="location" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-blue-400 tracking-widest uppercase text-xs font-medium mb-3">Location</p>
              <h2 className="text-4xl font-semibold tracking-tight mb-6">In the Heart of<br />Downtown Houston</h2>
              <p className="text-slate-400 mb-8 leading-relaxed">The Meridian sits at the intersection of Houston's business district and thriving downtown arts scene. The Metro rail stops one block away.</p>
              <div className="space-y-4">
                {[
                  { label: 'Address', val: '1200 Louisiana St, Houston, TX 77002' },
                  { label: 'Convention Center', val: '3-minute walk (0.2 mi)' },
                  { label: 'Metro Rail', val: 'Downtown transit station — 1 block' },
                  { label: 'Airport (IAH)', val: '22 minutes by car, 45 min by Metro' },
                ].map(({ label, val }) => (
                  <div key={label} className="flex items-start gap-4">
                    <MapPin size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-slate-400 text-xs">{label}</span>
                      <p className="text-sm">{val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative h-80 lg:h-auto min-h-[400px] overflow-hidden">
              <Image src="https://images.unsplash.com/photo-1561489401-fc47f5bf8a42?w=800&q=80" alt="Downtown Houston skyline" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent lg:hidden" />
            </div>
          </div>
        </div>
      </section>

      {/* Meetings CTA */}
      <section id="meetings" className="py-20 bg-blue-900">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight text-white mb-4">Meeting & Event Spaces</h2>
              <p className="text-blue-200 leading-relaxed mb-8">From intimate boardroom sessions for 4 to grand receptions for 320. All spaces equipped with latest video conferencing, professional AV, and curated catering.</p>
              <a href="#book" className="inline-flex items-center gap-2 bg-white text-blue-900 px-8 py-4 text-sm font-semibold hover:bg-blue-50 transition-colors">
                Request a Proposal <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Boardroom A', cap: '14 guests' },
                { name: 'Convention Hall', cap: '320 guests' },
                { name: 'Mid-Size Suite', cap: '80 guests' },
                { name: 'Skyline Terrace', cap: '120 guests' },
              ].map(({ name, cap }) => (
                <div key={name} className="bg-blue-800/50 border border-blue-700/50 p-5 hover:border-blue-500/50 transition-colors">
                  <h4 className="text-white font-medium mb-1">{name}</h4>
                  <p className="text-blue-300 text-sm">{cap}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} className="text-blue-900 fill-blue-900" />)}
          </div>
          <p className="text-xl text-slate-700 italic leading-relaxed mb-8">&ldquo;The Meridian gets business travel right. The meeting room was set up exactly as promised, the Wi-Fi never faltered, and checkout took 90 seconds. Exactly what a hotel should be.&rdquo;</p>
          <p className="text-slate-500 text-sm">Marcus T., VP Operations — Tulsa, OK</p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white border-t border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Building2 className="text-blue-400" size={24} />
                <div>
                  <span className="text-white font-semibold">The Meridian</span>
                  <span className="text-slate-400"> Houston</span>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">A full-service business hotel in Downtown Houston. Steps from the convention center, METRORail, and the city's premier business district.</p>
              <div className="flex gap-4">
                <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">LinkedIn</a>
                <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">Facebook</a>
              </div>
            </div>
            <div>
              <h4 className="text-slate-300 text-xs tracking-widest uppercase font-medium mb-4">Contact</h4>
              <div className="space-y-3 text-sm text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="mt-0.5 flex-shrink-0" />
                  <span>1200 Louisiana St<br />Houston, TX 77002</span>
                </div>
                <div>
                  <a href="tel:+17135551234" className="hover:text-white transition-colors">+1 (713) 555-1234</a>
                </div>
                <div>
                  <a href="mailto:sales@meridianhouston.com" className="hover:text-white transition-colors">sales@meridianhouston.com</a>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-slate-300 text-xs tracking-widest uppercase font-medium mb-4">Quick Links</h4>
              <div className="space-y-3 text-sm">
                {['Rooms & Suites', 'Business Services', 'Meeting Spaces', 'Dining', 'Careers', 'Media Inquiries'].map((link) => (
                  <a key={link} href="#" className="block text-slate-400 hover:text-white transition-colors">{link}</a>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-600 text-xs">© 2026 The Meridian Houston. All rights reserved.</p>
            <div className="flex gap-6 text-xs text-slate-600">
              <a href="#" className="hover:text-slate-400">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400">Terms</a>
              <a href="#" className="hover:text-slate-400">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
