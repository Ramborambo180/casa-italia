
import React, { useEffect } from 'react';

const About: React.FC = () => {
  useEffect(() => {
    document.title = "À propos de Casa Italia Consultancy";
  }, []);

  return (
    <div className="bg-white">
      <section className="py-24 px-6 text-center bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl lg:text-6xl font-black text-[#003B71] mb-8 leading-tight">Casa Italia <br/><span className="text-[#CE2B37]">Votre avenir commence ici</span></h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto italic uppercase tracking-widest text-sm font-bold">Agrément N° 001810/RDA/J06/SAAJPA/BAPP</p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-8 text-left">
          <div className="space-y-4">
            <h2 className="text-4xl font-black text-[#003B71]">L'Expertise Casa Italia</h2>
            <div className="h-1.5 w-20 bg-green-600 rounded-full"></div>
          </div>
          <div className="text-gray-600 leading-relaxed text-lg space-y-6">
            <p>Casa Italia Consultancy est l'agence de référence pour tous ceux qui souhaitent <strong>étudier en Chine et en Italie avec bourse</strong>.</p>
            <p>Basés à <strong>Dschang, Immeuble Dongo</strong>, nous offrons une gamme complète de services allant de l'admission universitaire avec bourse à l'assistance juridique et aux cours de langues.</p>
            <p>Notre mission est de briser les barrières financières et administratives pour permettre aux talents camerounais d'accéder aux meilleures universités mondiales.</p>
          </div>
          <div className="flex gap-12 pt-6">
             <div className="text-center">
               <span className="block text-4xl font-black text-[#CE2B37] mb-1">+500</span>
               <span className="text-xs font-bold text-[#003B71] uppercase tracking-widest">Bourses Gagnées</span>
             </div>
             <div className="text-center">
               <span className="block text-4xl font-black text-green-600 mb-1">100%</span>
               <span className="text-xs font-bold text-[#003B71] uppercase tracking-widest">Satisfaction</span>
             </div>
          </div>
        </div>
        <div className="relative h-[500px] rounded-[3rem] shadow-2xl overflow-hidden border-8 border-white">
           <img 
            src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800" 
            alt="Siège Casa Italia Dschang" 
            className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-[#003B71]/10"></div>
           <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-6 py-3 rounded-xl">
              <span className="text-[#003B71] font-black uppercase text-xs tracking-widest">Bureau Principal - Dschang</span>
           </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#003B71] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="p-10 bg-white/5 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold mb-6 text-[#CE2B37]">Engagement</h3>
            <p className="text-gray-300 leading-relaxed">Une transparence totale sur les délais et les procédures de visa.</p>
          </div>
          <div className="p-10 bg-white/5 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold mb-6 text-green-500">Excellence</h3>
            <p className="text-gray-300 leading-relaxed">Le meilleur taux de réussite visa et bourse à Dschang.</p>
          </div>
          <div className="p-10 bg-white/5 rounded-3xl border border-white/10">
            <h3 className="text-2xl font-bold mb-6 text-[#CE2B37]">Accompagnement</h3>
            <p className="text-gray-300 leading-relaxed">Un suivi juridique et humain de Dschang jusqu'à votre installation.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
