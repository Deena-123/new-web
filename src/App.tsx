/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight, ShieldCheck, Leaf, HardHat, Phone, Mail, MapPin } from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '#features' },
    { name: 'Products', href: '#products' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800/50 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center transform group-hover:scale-105 transition-transform bg-white border-2 border-amber-500/20">
              <img src="https://img.freepik.com/premium-vector/rmi-logo-rmi-letter-rmi-letter-logo-design-initials-rmi-logo-linked-with-circle-uppercase-monogram-logo-rmi-typography-technology-business-real-estate-brand_229120-84124.jpg" alt="RMI Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <span className="font-bold text-xl tracking-tight">Reshegeshan Mat Industries</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-400 hover:text-amber-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-zinc-950 text-sm font-bold rounded-full transition-colors"
            >
              Get a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-zinc-300" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-zinc-900 border-b border-zinc-800 md:hidden"
          >
            <div className="flex flex-col px-4 py-6 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base sm:text-lg font-medium text-zinc-300 hover:text-amber-400"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-4 px-5 py-3 bg-amber-500 text-zinc-950 text-center font-bold rounded-lg"
              >
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888086925-920a0eb56e11?q=80&w=2070&auto=format&fit=crop"
          alt="Construction Site Background"
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-amber-500/10 text-amber-500 text-sm font-semibold tracking-wider mb-6 border border-amber-500/20">
              PREMIUM CONSTRUCTION MATS
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1.1] mb-6">
              Building Stronger <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                Foundations.
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
              High-quality, durable woven mats designed for the toughest construction environments. 
              Eco-friendly, cost-effective, and built to last.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#products"
                className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold rounded-full flex items-center justify-center gap-2 transition-all hover:gap-4"
              >
                View Our Products <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="px-8 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-full flex items-center justify-center transition-colors border border-zinc-700 hover:border-zinc-600"
              >
                Contact Sales
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      icon: <ShieldCheck size={32} className="text-amber-500" />,
      title: 'Maximum Durability',
      description: 'Woven tightly to withstand heavy machinery, extreme weather, and rigorous construction site conditions.',
    },
    {
      icon: <Leaf size={32} className="text-amber-500" />,
      title: 'Eco-Friendly Materials',
      description: 'Made from sustainable, natural fibers that provide excellent curing properties for concrete and soil stabilization.',
    },
    {
      icon: <HardHat size={32} className="text-amber-500" />,
      title: 'Industry Standard',
      description: 'Trusted by top contractors and builders for reliable performance in curing, covering, and protecting sites.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6"
          >
            Why Choose RMI Mats?
          </motion.h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            Our mats aren't just covers; they are an essential tool for quality construction, ensuring proper curing and site safety.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-zinc-900/50 border border-zinc-800/50 p-8 rounded-2xl hover:bg-zinc-900 transition-colors group"
            >
              <div className="w-16 h-16 bg-zinc-950 rounded-xl flex items-center justify-center mb-6 border border-zinc-800 group-hover:border-amber-500/50 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  // Using placeholder images that evoke the texture/look of the user's provided images
  const products = [
    {
      name: 'Standard Woven Mats',
      desc: 'Ideal for general concrete curing and light surface protection.',
      img: 'https://i.ibb.co/k6G2s43B/1.png',
    },
    {
      name: 'Heavy-Duty Construction Rolls',
      desc: 'Thicker weave for heavy traffic areas and extended outdoor exposure.',
      img: 'https://i.ibb.co/Mxrk50HK/2.png',
    },
  ];

  return (
    <section id="products" className="py-24 bg-zinc-900 relative border-y border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6">Our Core Products</h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              We manufacture and supply high-grade rolled mats tailored for the construction industry. 
              Available in bulk quantities for projects of any scale.
            </p>
          </div>
          <a href="#contact" className="text-amber-500 hover:text-amber-400 font-semibold flex items-center gap-2">
            Request Full Catalog <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-3xl aspect-[4/3] bg-zinc-800"
            >
              <img 
                src={product.img} 
                alt={product.name}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-zinc-300 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {product.desc}
                </p>
                <button className="px-6 py-2 bg-white text-zinc-950 font-bold rounded-full text-sm hover:bg-amber-500 transition-colors">
                  Learn More
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-zinc-900 rounded-3xl p-8 md:p-12 border border-amber-500/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          
          <div className="text-center mb-12 relative z-10">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">Benefits of Moulding Mat</h3>
            <p className="text-zinc-400 max-w-2xl mx-auto">Discover why our moulding mats are the preferred choice for construction professionals across the industry.</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              { title: 'Easy for Plastering', desc: 'Provides an optimal surface texture that makes the plastering process straightforward and highly efficient.' },
              { title: 'Does not Require Hocking', desc: 'Saves significant time and labor costs by eliminating the need for manual surface hocking.' },
              { title: 'Easy to Remove Centering Sheets', desc: 'Designed to ensure centering sheets can be removed effortlessly without damaging the concrete.' },
              { title: 'Less Cost', desc: 'A highly cost-effective solution that reduces overall project expenses without compromising quality.' },
            ].map((benefit, i) => (
              <div key={i} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6 hover:border-amber-500/50 transition-colors group">
                <div className="text-5xl font-black text-zinc-800 group-hover:text-amber-500/20 transition-colors mb-4">0{i + 1}</div>
                <h4 className="text-lg font-bold mb-3 text-zinc-100 group-hover:text-amber-400 transition-colors">{benefit.title}</h4>
                <p className="text-sm text-zinc-400 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-zinc-950 rounded-3xl p-8 md:p-12 border border-zinc-800"
        >
          <div className="text-center mb-10">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Standard Dimensions & Pricing</h3>
            <p className="text-zinc-400">High-quality construction mats available in standard sizes.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { width: '4', length: '75', price: '750' },
              { width: '4', length: '50', price: '530' },
              { width: '4', length: '30', price: '310' },
            ].map((item, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 flex flex-col items-center text-center hover:border-amber-500/50 transition-colors group">
                <div className="text-zinc-400 mb-4 font-medium flex items-center gap-2">
                  <span className="text-white text-xl">{item.width}</span> Width <X size={14} className="text-zinc-600" /> <span className="text-white text-xl">{item.length}</span> Length
                </div>
                <div className="text-3xl sm:text-4xl font-black text-amber-500 group-hover:scale-110 transition-transform duration-300">₹{item.price}</div>
                <div className="text-sm text-zinc-500 mt-2 uppercase tracking-wider font-semibold">Rupees</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6">About RMI</h2>
            <p className="text-zinc-400 text-base sm:text-lg mb-6 leading-relaxed">
              At Reshegeshan Mat Industries (RMI), we specialize in producing the finest woven mats for the construction sector. 
              With years of expertise, we understand the critical role quality materials play in building strong foundations.
            </p>
            <p className="text-zinc-400 text-base sm:text-lg mb-8 leading-relaxed">
              Our manufacturing process ensures every roll meets strict industry standards, providing builders and contractors 
              with the reliable tools they need for concrete curing, site protection, and more.
            </p>
            
            <div className="grid grid-cols-2 gap-y-8 gap-x-6 pt-8 border-t border-zinc-800">
              <div>
                <div className="text-3xl sm:text-4xl font-black text-amber-500 mb-2">50k+</div>
                <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Delivery Completed Successfully</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-amber-500 mb-2">100%</div>
                <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Quality Assured</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-amber-500 mb-2">70+</div>
                <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Years of Experience</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-amber-500 mb-2">Pan India</div>
                <div className="text-sm text-zinc-500 font-medium uppercase tracking-wider">Delivery Network</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-zinc-800 relative z-10">
              <img 
                src="https://i.ibb.co/FLhq4TLv/3.png" 
                alt="RMI Mats"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-amber-500/20 rounded-3xl z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-zinc-900 border-t border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6"
          >
            Ready to Order?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-base sm:text-lg"
          >
            Get in touch with our sales team today for bulk pricing, custom orders, or any inquiries about our products.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 flex flex-col items-center text-center hover:border-amber-500/30 transition-colors"
          >
            <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center text-amber-500 mb-6 border border-zinc-800">
              <Phone size={24} />
            </div>
            <div className="text-sm text-zinc-500 mb-2 uppercase tracking-wider font-semibold">Call Us</div>
            <div className="font-medium text-base sm:text-lg">+91 8637415022</div>
            <div className="font-medium text-base sm:text-lg">+91 9626220883</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 flex flex-col items-center text-center hover:border-amber-500/30 transition-colors"
          >
            <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center text-amber-500 mb-6 border border-zinc-800">
              <Mail size={24} />
            </div>
            <div className="text-sm text-zinc-500 mb-2 uppercase tracking-wider font-semibold">Email Us</div>
            <div className="font-medium text-base sm:text-lg">kubhehari@gmail.com</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 flex flex-col items-center text-center hover:border-amber-500/30 transition-colors"
          >
            <div className="w-14 h-14 bg-zinc-900 rounded-full flex items-center justify-center text-amber-500 mb-6 border border-zinc-800">
              <MapPin size={24} />
            </div>
            <div className="text-sm text-zinc-500 mb-2 uppercase tracking-wider font-semibold">Location</div>
            <div className="font-medium text-base leading-relaxed text-zinc-300">
              5/ 105 C. Chettiyar Street,<br />
              Dharapuram, Kadayampatti - Tk,<br />
              Salem Dt, Tamilnadu - 636 309.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 py-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden flex items-center justify-center bg-white border border-zinc-800">
            <img src="https://img.freepik.com/premium-vector/rmi-logo-rmi-letter-rmi-letter-logo-design-initials-rmi-logo-linked-with-circle-uppercase-monogram-logo-rmi-typography-technology-business-real-estate-brand_229120-84124.jpg" alt="RMI Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <span className="font-bold text-base sm:text-lg">Reshegeshan Mat Industries</span>
        </div>
        
        <div className="text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} Reshegeshan Mat Industries. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-zinc-500 hover:text-amber-500 transition-colors text-sm">Privacy Policy</a>
          <a href="#" className="text-zinc-500 hover:text-amber-500 transition-colors text-sm">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-amber-500/30">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Products />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
