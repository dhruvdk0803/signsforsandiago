"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  Store, 
  Building2, 
  Building, 
  CheckCircle2, 
  ArrowRight,
  Star,
  PhoneCall,
  PenTool,
  Hammer,
  Truck,
  ShieldCheck
} from 'lucide-react';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-[104px] md:pt-[116px]">
        {/* REVAMPED HERO SECTION */}
        <section className="relative bg-secondary text-white overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559589689-577aabd1ce4c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent blur-3xl opacity-50"></div>
          
          <div className="container mx-auto px-4 md:px-8 py-20 md:py-32 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              
              {/* Hero Text Content */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={staggerContainer}
                className="max-w-2xl"
              >
                <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
                  <div className="flex -space-x-2">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-secondary bg-gray-300 flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400 ml-2">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <span className="text-sm font-medium text-gray-300 ml-1">Trusted by 500+ businesses</span>
                </motion.div>

                <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 leading-[1.1] tracking-tighter">
                  We <span className="text-primary">Design</span> <br/>
                  Manufacture <br/>
                  & <span className="text-primary">Install</span>
                </motion.h1>
                
                <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed">
                  Elevate your brand with premium custom signage. From illuminated channel letters to monument signs, we handle everything in-house to ensure your business stands out.
                </motion.p>
                
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-8 h-14 text-lg shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:shadow-[0_0_30px_rgba(225,29,72,0.6)] transition-all">
                    Get a Free Quote
                  </Button>
                  <Button size="lg" variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white hover:text-secondary font-bold rounded-full px-8 h-14 text-lg backdrop-blur-sm">
                    View Our Work
                  </Button>
                </motion.div>

                <motion.div variants={fadeInUp} className="mt-10 flex items-center gap-6 text-sm text-gray-400 font-medium">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="text-primary" size={20} />
                    <span>Licensed & Insured</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary" size={20} />
                    <span>100% In-House</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Hero Image Composition */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="relative hidden md:block"
              >
                <div className="absolute inset-0 bg-primary/30 blur-[100px] rounded-full"></div>
                <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl aspect-[4/3] group">
                  <img 
                    src="/images/blackrock-sign.png" 
                    alt="Premium Illuminated Sign" 
                    className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-transparent to-transparent"></div>
                </div>
                
                {/* Floating Element */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className="absolute -bottom-8 -left-8 bg-white text-secondary p-5 rounded-2xl shadow-2xl flex items-center gap-4 border border-gray-100"
                >
                  <div className="bg-red-50 p-3 rounded-full text-primary">
                    <Building2 size={28} />
                  </div>
                  <div>
                    <p className="font-black text-xl leading-none">#1 Rated</p>
                    <p className="text-sm text-gray-500 font-medium">Sign Company in CA</p>
                  </div>
                </motion.div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Trusted By Banner */}
        <section className="border-b border-gray-200 bg-white py-8">
          <div className="container mx-auto px-4 md:px-8">
            <p className="text-center text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Trusted by industry leaders</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale">
              <span className="text-xl md:text-2xl font-black">HOME DEPOT</span>
              <span className="text-xl md:text-2xl font-black">HARBOR FREIGHT</span>
              <span className="text-xl md:text-2xl font-black">PANDA EXPRESS</span>
              <span className="text-xl md:text-2xl font-black">STATE FARM</span>
              <span className="text-xl md:text-2xl font-black">CHASE BANK</span>
            </div>
          </div>
        </section>

        {/* About / Intro Section */}
        <section id="about" className="py-20 md:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6">High Quality Commercial Signs</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto mb-8 rounded-full"></div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Signs for America knows the impact quality signs help to raise brand awareness, increase sales, boost profits, and reach more customers. We have a team of experts who will assist you in achieving your business goals. From illuminated channel letter signs to monument sign designs. We design attractive signage that lasts for years. If you're starting a new business, refreshing your company's branding, or want new signage that matches your current branding, we'll get the job done!
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Process Section */}
        <section className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6">Our Simple 3-Step Process</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
            >
              {/* Connecting Line (Desktop only) */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-200 z-0"></div>

              {/* Step 1 */}
              <motion.div variants={fadeInUp} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-24 h-24 bg-white border-4 border-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:border-primary group-hover:shadow-xl transition-all duration-300">
                  <PenTool size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">1. Custom Design</h3>
                <p className="text-gray-600">We take your logo and style to design the perfect sign using Adobe Illustrator and Flexi.</p>
              </motion.div>

              {/* Step 2 */}
              <motion.div variants={fadeInUp} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-24 h-24 bg-white border-4 border-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:border-primary group-hover:shadow-xl transition-all duration-300">
                  <Hammer size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">2. In-House Fabrication</h3>
                <p className="text-gray-600">Your signs are manufactured in-house by our expert team using premium, durable materials.</p>
              </motion.div>

              {/* Step 3 */}
              <motion.div variants={fadeInUp} className="relative z-10 flex flex-col items-center text-center group">
                <div className="w-24 h-24 bg-white border-4 border-gray-100 rounded-full flex items-center justify-center mb-6 group-hover:border-primary group-hover:shadow-xl transition-all duration-300">
                  <Truck size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">3. Pro Installation</h3>
                <p className="text-gray-600">Our licensed crews use bucket trucks and cranes to safely and perfectly install your new sign.</p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* UPGRADED Services Grid with Images */}
        <section id="services" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6">Signage Solutions</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {/* Service 1: Educational */}
              <motion.div variants={fadeInUp} className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group overflow-hidden flex flex-col">
                <div className="h-56 w-full overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop" alt="Educational Signs" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg">
                    <GraduationCap size={24} />
                  </div>
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-4">Educational Signs</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    Represent your school proudly and with enthusiasm by creating a custom sign to catch eyes with our expert team. Show potential future students, visitors and all audiences your school spirit.
                  </p>
                  <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all mt-auto">
                    Learn more <ArrowRight size={16} className="ml-1" />
                  </a>
                </div>
              </motion.div>

              {/* Service 2: Retail */}
              <motion.div variants={fadeInUp} className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group overflow-hidden flex flex-col">
                <div className="h-56 w-full overflow-hidden relative">
                  <img src="/images/blackrock-sign.png" alt="Retail Signs" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Store size={24} />
                  </div>
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-4">New Retail Signs</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    Create lasting, first impressions with your customers before they even step foot into your establishment. A custom sign will enhance and strengthen your branding inside and outside your store.
                  </p>
                  <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all mt-auto">
                    Learn more <ArrowRight size={16} className="ml-1" />
                  </a>
                </div>
              </motion.div>

              {/* Service 3: Business Parks (Using Fullerton Image) */}
              <motion.div variants={fadeInUp} className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group overflow-hidden flex flex-col">
                <div className="h-56 w-full overflow-hidden relative">
                  <img src="/images/fullerton-sign.png" alt="Business Park Signs" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Building2 size={24} />
                  </div>
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-4">Business Parks</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    If you want your park to stand out from the crowd, increase its value, and attract more customers for the park tenants, we can create custom business signs!
                  </p>
                  <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all mt-auto">
                    Learn more <ArrowRight size={16} className="ml-1" />
                  </a>
                </div>
              </motion.div>

              {/* Service 4: Franchise */}
              <motion.div variants={fadeInUp} className="bg-white rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group overflow-hidden flex flex-col">
                <div className="h-56 w-full overflow-hidden relative">
                  <img src="/images/panda-sign.png" alt="Franchise Signs" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-6 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg">
                    <Building size={24} />
                  </div>
                </div>
                <div className="p-6 md:p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold mb-4">Franchise Signs</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    If you are opening a new franchise, let us create a cohesive appearance for your franchise by creating signs using your brand's color, font, logo, and size specifications.
                  </p>
                  <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all mt-auto">
                    Learn more <ArrowRight size={16} className="ml-1" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Mid-Page CTA Banner */}
        <section className="py-16 bg-primary text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559589689-577aabd1ce4c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-black mb-2">Ready to upgrade your visibility?</h2>
                <p className="text-white/80 text-lg">Get a free consultation and quote for your custom sign project today.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 shrink-0">
                <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold rounded-full px-8 h-14 text-lg shadow-xl">
                  Get a Quote
                </Button>
                <a href="tel:760-840-1350">
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary font-bold rounded-full px-8 h-14 text-lg flex items-center gap-2">
                    <PhoneCall size={20} />
                    760-840-1350
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects Gallery (Expanded to 6 items) */}
        <section id="projects" className="py-20 md:py-32 bg-white">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6">Our Recent Work</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
              <p className="text-lg text-gray-600 mt-6 max-w-2xl mx-auto">
                Take a look at some of the high-quality custom signs we've designed, manufactured, and installed for businesses across the country.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {/* Project 1 */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/blackrock-sign.png" 
                  alt="Black Rock Coffee Bar Illuminated Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Illuminated Retail Signs</h3>
                  <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Black Rock Coffee Bar</p>
                </div>
              </motion.div>

              {/* Project 2 */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/panda-sign.png" 
                  alt="Panda Express Franchise Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Restaurant Signage</h3>
                  <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Panda Express</p>
                </div>
              </motion.div>

              {/* Project 3 */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/monument-sign.png" 
                  alt="Sorrento Commerce Park Monument Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Monument Signs</h3>
                  <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Sorrento Commerce Park</p>
                </div>
              </motion.div>

              {/* Project 4 */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/ritas-sign.png" 
                  alt="Rita's Ice Franchise Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Franchise Signage</h3>
                  <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Rita's Ice</p>
                </div>
              </motion.div>

              {/* Project 5 (New Fullerton Sign) */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/fullerton-sign.png" 
                  alt="Fullerton Brea Business Park Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Business Park Signs</h3>
                  <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Fullerton Brea Business Park</p>
                </div>
              </motion.div>

              {/* Project 6 (Fabrication/Installation placeholder to balance grid) */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1554463529-e27854014799?q=80&w=2070&auto=format&fit=crop" 
                  alt="Custom Sign Fabrication" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <h3 className="text-white text-xl font-bold mb-1 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Custom Fabrication</h3>
                  <p className="text-gray-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">In-House Manufacturing</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Why Us Section */}
        <section className="py-20 md:py-32 bg-secondary text-white">
          <div className="container mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
              >
                <h2 className="text-3xl md:text-5xl font-black mb-6">Why Signs for America?</h2>
                <div className="w-24 h-1.5 bg-primary mb-8 rounded-full"></div>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  We're the best at what we do! Get service from a licensed, insured company with COI's and professional, safe execution. Signs for America runs a highly reputable, safe, effective, licensed, and bonded operation with nearly 100% in-house staff and equipment.
                </p>
                <ul className="space-y-4">
                  {[
                    "Bucket trucks, cranes, and experienced crews",
                    "Electrical parts to repair or install new signage",
                    "Minor repairs, maintenance, and site assessments",
                    "Permit, design, build and install new signs"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                      <span className="text-gray-200">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative"
              >
                <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1582490784218-81666c890615?q=80&w=2070&auto=format&fit=crop" 
                    alt="Sign Installation" 
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-primary text-white p-8 rounded-3xl shadow-2xl hidden md:block">
                  <p className="text-4xl font-black mb-2">100%</p>
                  <p className="font-bold uppercase tracking-wider text-sm">In-House Production</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 md:py-32 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-5xl font-black mb-6">See what our customers say</h2>
              <div className="w-24 h-1.5 bg-primary mx-auto rounded-full"></div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                {
                  name: "Stephen Burden",
                  text: "Signs for America is the best sign shop. The owner Frank is a sign nerd...and that's a good thing! He goes the extra distance to ensure the sign you get is the sign you want and then some. Highly recommended."
                },
                {
                  name: "Joe Campbell",
                  text: "I've been a Project Manager for almost ten years. Companies like Frank's are very, VERY few and far between. I couldn't have been happier with his services and consider myself extremely lucky to have found him."
                },
                {
                  name: "Fritzie Urquhart",
                  text: "I appreciate the professional service and excellent results that I received. The staff is congenial and helpful, and the work was completed before the due date. I am very impressed with their expertise."
                }
              ].map((testimonial, i) => (
                <motion.div key={i} variants={fadeInUp} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative">
                  <div className="flex text-primary mb-4">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                  <div className="font-bold text-lg">{testimonial.name}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-24 bg-secondary text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559589689-577aabd1ce4c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
          
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl md:text-6xl font-black mb-6">Let's Build Something Great</h2>
              <p className="text-xl mb-10 text-gray-300 leading-relaxed">
                If you're starting a new business, refreshing your company's branding, or want new signage that matches your current branding, we'll get the job done.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-10 h-16 text-lg shadow-[0_0_20px_rgba(225,29,72,0.4)] hover:-translate-y-1 transition-all">
                  Get Your Free Quote
                </Button>
                <a href="tel:760-840-1350">
                  <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-secondary font-bold rounded-full px-10 h-16 text-lg flex items-center gap-2 hover:-translate-y-1 transition-all">
                    <PhoneCall size={20} />
                    Call 760-840-1350
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}