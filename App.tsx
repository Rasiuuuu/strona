import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, ChevronDown, Users, Linkedin } from 'lucide-react';
import { TEXT_CONTENT, PERSONALITY_TRAITS, VALUES, CONTACT_DETAILS, IMAGES } from './constants';
import { Section, Container } from './components/Layout';
import { Blob, IllustrationPlaceholder, ProfileImage, SafeImage } from './components/Decorations';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  return (
    <div className="font-sans antialiased text-warm-900 selection:bg-warm-300 selection:text-warm-900">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-warm-50/80 backdrop-blur-md border-b border-warm-200/50 py-4">
        <Container className="flex justify-between items-center">
          <span className="text-xl font-serif font-bold tracking-tight text-warm-900">Witaj.</span>
          <a 
            href="#contact" 
            className="px-6 py-2 bg-warm-900 text-warm-50 rounded-full text-sm font-medium hover:bg-warm-400 transition-colors duration-300"
          >
            Kontakt
          </a>
        </Container>
      </nav>

      {/* SEKCJA 1 — HERO */}
      <Section id="home" className="pt-40 pb-32 min-h-screen flex items-center">
        <Blob className="bg-warm-300 top-0 left-0 w-96 h-96 -translate-x-1/2 -translate-y-1/2" />
        <Blob className="bg-warm-200 bottom-0 right-0 w-[500px] h-[500px] translate-x-1/4 translate-y-1/4" />
        
        <Container>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.1] text-warm-900">
                {TEXT_CONTENT.hero.headline}
              </motion.h1>
              <motion.p variants={fadeIn} className="text-xl md:text-2xl text-warm-800 leading-relaxed font-light">
                {TEXT_CONTENT.hero.subheadline}
              </motion.p>
              <motion.div variants={fadeIn}>
                <a 
                  href="#contact"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-warm-400 text-white rounded-full text-lg font-medium hover:bg-warm-500 transition-all duration-300 shadow-lg shadow-warm-400/30 transform hover:-translate-y-1"
                >
                  {TEXT_CONTENT.hero.cta} <ArrowRight className="w-5 h-5" />
                </a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative"
            >
               {/* 
                 ZDJĘCIE PROFILOWE (HERO)
                 Zmienisz je w pliku constants.tsx lub dodając plik /public/assets/hero.jpg
               */}
               <ProfileImage src={IMAGES.profile.main} />
            </motion.div>
          </div>
        </Container>
        
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce opacity-50">
          <ChevronDown className="w-8 h-8 text-warm-800" />
        </div>
      </Section>

      {/* SEKCJA 2 — O MNIE */}
      <Section id="about" dark>
        <Container>
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
               <div className="relative h-[500px] w-full bg-white rounded-[2rem] overflow-hidden shadow-sm p-4">
                  <div className="w-full h-full bg-warm-200 rounded-[1.5rem] relative overflow-hidden">
                     {/* 
                        ZDJĘCIE "O MNIE"
                        Usunięto opacity-90 i mix-blend-multiply
                     */}
                     <SafeImage 
                        src={IMAGES.about.meeting} 
                        className="w-full h-full object-cover" 
                        alt="Rozmowa przy stole" 
                     />
                     {/* Usunięto nakładkę (overlay) */}
                  </div>
               </div>
            </div>
            
            <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
              <motion.h2 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-serif text-warm-900 mb-6"
              >
                {TEXT_CONTENT.about.title}
              </motion.h2>
              <div className="space-y-6 text-lg md:text-xl text-warm-800 leading-relaxed font-light">
                {TEXT_CONTENT.about.paragraphs.map((p, idx) => (
                  <motion.p 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* SEKCJA 3 — MOJA OSOBOWOŚĆ */}
      <Section id="personality">
        <Container>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-4xl font-serif text-warm-900">Moja Osobowość</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PERSONALITY_TRAITS.map((trait, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-warm-200/50 transition-all duration-300 border border-warm-100 group"
              >
                <div className="w-14 h-14 bg-warm-100 rounded-2xl flex items-center justify-center mb-6 text-warm-400 group-hover:bg-warm-400 group-hover:text-white transition-colors duration-300">
                  <trait.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-warm-900 mb-2">{trait.title}</h3>
                <p className="text-warm-800">{trait.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>

      {/* SEKCJA 4 — JAK WIDZĘ LUDZI */}
      <Section id="people" dark className="text-center">
        <Container className="max-w-4xl">
          <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             whileInView={{ scale: 1, opacity: 1 }}
             viewport={{ once: true }}
             className="mb-12 mx-auto w-32 h-32 bg-warm-200 rounded-full flex items-center justify-center"
          >
             <Users className="w-16 h-16 text-warm-400" />
          </motion.div>

          <h2 className="text-4xl font-serif text-warm-900 mb-12">{TEXT_CONTENT.people.title}</h2>
          
          <div className="space-y-8">
             {TEXT_CONTENT.people.paragraphs.map((p, idx) => (
               <motion.p 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`text-xl md:text-2xl leading-relaxed text-warm-900 ${idx === TEXT_CONTENT.people.paragraphs.length - 1 ? "font-medium mt-8 text-warm-400" : "font-light"}`}
               >
                 {p}
               </motion.p>
             ))}
          </div>
        </Container>
      </Section>

      {/* SEKCJA 5 — CO MNIE NAPĘDZA */}
      <Section id="passion">
        <Container>
           <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                 <h2 className="text-4xl font-serif text-warm-900 mb-6">{TEXT_CONTENT.passion.title}</h2>
                 {TEXT_CONTENT.passion.paragraphs.map((p, idx) => (
                   <p key={idx} className="text-lg text-warm-800 leading-relaxed">
                     {p}
                   </p>
                 ))}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                 <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="col-span-2 h-64 bg-warm-200 rounded-[2rem] overflow-hidden"
                 >
                    {/* ZDJĘCIE PASJE 1 - USUNIĘTO GRAYSCALE */}
                    <SafeImage 
                        src={IMAGES.passion.woodwork} 
                        className="w-full h-full object-cover" 
                        alt="Praca z drewnem" 
                    />
                 </motion.div>
                 <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="h-48 bg-warm-300 rounded-[2rem] overflow-hidden"
                 >
                     {/* ZDJĘCIE PASJE 2 - USUNIĘTO GRAYSCALE */}
                     <SafeImage 
                        src={IMAGES.passion.cooking} 
                        className="w-full h-full object-cover" 
                        alt="Gotowanie" 
                     />
                 </motion.div>
                 <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="h-48 bg-warm-100 rounded-[2rem] overflow-hidden border-2 border-warm-200"
                 >
                     {/* ZDJĘCIE PASJE 3 - USUNIĘTO GRAYSCALE */}
                     <SafeImage 
                         src={IMAGES.passion.crafts}
                         className="w-full h-full object-cover"
                         alt="Rękodzieło"
                     />
                 </motion.div>
              </div>
           </div>
        </Container>
      </Section>

      {/* SEKCJA 6 — MOJE WARTOŚCI */}
      <Section id="values" dark>
        <Container className="text-center">
           <h2 className="text-4xl font-serif text-warm-900 mb-4">Moje Wartości</h2>
           <p className="text-lg text-warm-500 italic mb-12">"Najważniejsze, żeby ludzie czuli, że jestem po ich stronie."</p>

           <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {VALUES.map((val, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05, backgroundColor: '#E07A5F', color: '#fff' }}
                  className="px-8 py-4 bg-white rounded-full text-warm-900 font-medium text-lg shadow-sm cursor-default border border-warm-200 transition-colors"
                >
                  {val.label}
                </motion.div>
              ))}
           </div>
        </Container>
      </Section>

      {/* SEKCJA 7 — DOKĄD IDĘ */}
      <Section id="future">
         <Container>
            <div className="bg-warm-900 rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden">
               {/* Decorative path */}
               <svg className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,100 C30,80 70,80 100,0" stroke="white" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke" strokeDasharray="5,5" />
               </svg>

               <div className="relative z-10 max-w-3xl mx-auto text-center space-y-10">
                  <h2 className="text-4xl font-serif mb-8">{TEXT_CONTENT.future.title}</h2>
                  <div className="space-y-6">
                    {TEXT_CONTENT.future.paragraphs.map((p, idx) => (
                      <p key={idx} className="text-xl md:text-2xl font-light leading-relaxed text-warm-100">
                        {p}
                      </p>
                    ))}
                  </div>
                  <div className="pt-8">
                    <ArrowRight className="w-12 h-12 text-warm-400 mx-auto" />
                  </div>
               </div>
            </div>
         </Container>
      </Section>

      {/* SEKCJA 8 — KONTAKT */}
      <Section id="contact" className="text-center min-h-[60vh] flex flex-col justify-center">
         <Container>
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="space-y-8"
             >
               <div className="inline-block p-4 bg-warm-100 rounded-full mb-4">
                  <Mail className="w-8 h-8 text-warm-400" />
               </div>
               <h2 className="text-5xl md:text-7xl font-serif text-warm-900">
                 Chcesz pogadać?
                 <br />
                 <span className="text-warm-400">Zawsze chętnie.</span>
               </h2>
               
               <div className="pt-10 flex flex-col sm:flex-row gap-6 justify-center items-center">
                 <a 
                   href={`mailto:${CONTACT_DETAILS.email}`}
                   className="px-8 py-4 bg-warm-900 text-white text-xl rounded-full hover:bg-warm-800 transition-all hover:scale-105 shadow-xl flex items-center gap-3 min-w-[200px] justify-center"
                 >
                   <Mail className="w-6 h-6" />
                   {TEXT_CONTENT.contact.cta}
                 </a>
                 
                 <a 
                    href={CONTACT_DETAILS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 bg-white text-warm-900 border-2 border-warm-100 text-xl rounded-full hover:border-warm-300 hover:bg-warm-50 transition-all hover:scale-105 shadow-lg flex items-center gap-3 min-w-[200px] justify-center"
                 >
                    <Linkedin className="w-6 h-6 text-[#0077b5]" />
                    LinkedIn
                 </a>
               </div>
             </motion.div>
         </Container>
         
         <footer className="mt-auto pt-20 pb-10 text-warm-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Warm Relations. Design inspired by humanity.</p>
         </footer>
      </Section>
    </div>
  );
}