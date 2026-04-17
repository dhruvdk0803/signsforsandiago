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
  Star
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
        {/* Hero Section */}
        <section className="relative bg-secondary text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559589689-577aabd1ce4c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-luminosity"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/90 to-transparent"></div>
          
          <div className="container mx-auto px-4 md:px-8 py-24 md:py-32 lg:py-48 relative z-10">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-3xl"
            >
              <motion.div variants={fadeInUp} className="inline-block bg-primary text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 tracking-wider uppercase">
                Signs For America
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-black mb-6 leading-[1.1] tracking-tighter">
                We Design <span className="text-primary">·</span> Manufacture <span className="text-primary">·</span> Install
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed max-w-2xl">
                At Signs for America, we design in-house with Adobe Illustrator and Flexi. We take your logo and style to design the perfect sign for your business. Installation is our specialty; we install for the signs we make and National Sign Companies.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-8 h-14 text-lg">
                  Get a Quote
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-secondary font-bold rounded-full px-8 h-14 text-lg">
                  View Our Projects
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* About / Intro Section */}
        <section id="about" className="py-20 md:py-32 bg-white">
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
                Signs for America knows the impact quality signs help to raise brand awareness, increase sales, boost profits, and reach more customers. We have a team of experts who will assist you in achieving your business goals. From illuminated channel letter signs to monument sign designs. We design attractive signage that lasts for years. If you're starting a new business, refreshing your company's branding, or want new signage that matches your current branding, we'll get the job done! We'll stay true to your vision and create signage within your budget and schedule.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section id="services" className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 md:px-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {/* Service 1 */}
              <motion.div variants={fadeInUp} className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-16 h-16 bg-red-50 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <GraduationCap size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Educational Signs</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Represent your school proudly and with enthusiasm by creating a custom sign to catch eyes with our expert team. Show potential future students, visitors and all audiences your school spirit by adorning your campus with lobby signage, monument signs, dimensional letters and more.
                </p>
                <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all">
                  Learn more <ArrowRight size={16} className="ml-1" />
                </a>
              </motion.div>

              {/* Service 2 */}
              <motion.div variants={fadeInUp} className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-16 h-16 bg-red-50 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Store size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">New Retail Signs</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Create lasting, first impressions with your customers before they even step foot into your establishment with a custom sign for your store. A custom sign will enhance and strengthen your branding inside and outside your store, and attract potential customers in the vicinity.
                </p>
                <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all">
                  Learn more <ArrowRight size={16} className="ml-1" />
                </a>
              </motion.div>

              {/* Service 3 */}
              <motion.div variants={fadeInUp} className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-16 h-16 bg-red-50 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Building2 size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Business Parks</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  If you want your park to stand out from the crowd, increase its value, and attract more customers for the park tenants, we can create custom business signs! Our experts will design custom signage for your business that will help your customer identify your brand name.
                </p>
                <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all">
                  Learn more <ArrowRight size={16} className="ml-1" />
                </a>
              </motion.div>

              {/* Service 4 */}
              <motion.div variants={fadeInUp} className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow group">
                <div className="w-16 h-16 bg-red-50 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Building size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">Franchise Signs</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  If you are opening a new franchise, let us create a cohesive appearance for your franchise by creating signs using your brand's color, font, logo, and size specifications. We ensure consistency across all your locations.
                </p>
                <a href="#" className="inline-flex items-center text-primary font-bold hover:gap-2 transition-all">
                  Learn more <ArrowRight size={16} className="ml-1" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Featured Projects Gallery */}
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
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {/* Project 1 */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/blackrock-sign.png" 
                  alt="Black Rock Coffee Bar Illuminated Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h3 className="text-white text-2xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Illuminated Retail Signs</h3>
                  <p className="text-gray-300 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Black Rock Coffee Bar</p>
                </div>
              </motion.div>

              {/* Project 2 */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/panda-sign.png" 
                  alt="Panda Express Franchise Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h3 className="text-white text-2xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Franchise Signage</h3>
                  <p className="text-gray-300 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Panda Express</p>
                </div>
              </motion.div>

              {/* Project 3 */}
              <motion.div variants={fadeInUp} className="group relative overflow-hidden rounded-3xl shadow-lg aspect-square bg-gray-100">
                <img 
                  src="/images/monument-sign.png" 
                  alt="Sorrento Commerce Park Monument Sign" 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                  <h3 className="text-white text-2xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">Monument Signs</h3>
                  <p className="text-gray-300 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">Sorrento Commerce Park</p>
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

        {/* CTA Section */}
        <section className="py-24 bg-primary text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1559589689-577aabd1ce4c?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="max-w-3xl mx-auto"
            >
              <h2 className="text-4xl md:text-6xl font-black mb-6">Want to See More?</h2>
              <p className="text-xl mb-10 text-white/90 leading-relaxed">
                If you're starting a new business, refreshing your company's branding, or want new signage that matches your current branding, we'll get the job done.
              </p>
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-bold rounded-full px-10 h-16 text-lg shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                SEE MORE PROJECTS
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}