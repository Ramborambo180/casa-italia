
import React, { useEffect } from 'react';

const Procedures: React.FC = () => {
  useEffect(() => {
    document.title = "Procédures & Dossiers | Casa Italia Consultancy Dschang";
  }, []);

  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <h1 className="text-5xl font-black text-[#003B71] mb-6">Procédures & Dossiers</h1>
          <div className="h-1.5 w-24 bg-[#CE2B37] mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-500 italic">Transparence et efficacité Casa Italia pour vos démarches d'immigration.</p>
        </header>

        <div className="space-y-12 mb-32">
          {[
            { title: "1. Évaluation initiale", desc: "Nous analysons votre profil et vos objectifs académiques pour déterminer la meilleure voie de visa et de bourse." },
            { title: "2. Constitution du dossier", desc: "Collecte rigoureuse des documents : passeport, diplômes, justificatifs financiers et formulaires consulaires." },
            { title: "3. Dépôt & Suivi", desc: "Accompagnement Casa Italia pour le rendez-vous consulaire et suivi constant de l'état d'avancement du dossier." },
            { title: "4. Préparation au départ", desc: "Orientation finale, cours de langue intensifs et conseils sur le logement en Italie ou en Chine." }
          ].map((step, i) => (
            <div key={i} className="flex gap-8 items-start bg-[#F8FAFC] p-10 rounded-[2rem] border border-gray-100 hover:shadow-lg transition-all">
               <div className="w-16 h-16 bg-[#CE2B37] text-white rounded-2xl flex items-center justify-center font-black text-2xl flex-shrink-0 shadow-lg shadow-red-200">{i+1}</div>
               <div>
                  <h3 className="text-2xl font-bold text-[#003B71] mb-4 uppercase tracking-tighter">{step.title}</h3>
                  <p className="text-gray-500 text-lg leading-relaxed">{step.desc}</p>
               </div>
            </div>
          ))}
        </div>

        <div className="bg-[#003B71] text-white p-12 lg:p-20 rounded-[3rem] text-center shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-[#CE2B37] opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
           <h2 className="text-3xl font-black mb-10 underline decoration-[#CE2B37] underline-offset-8 uppercase tracking-widest">Documents Requis (Général)</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                "Passeport valide",
                "Diplômes originaux",
                "Relevés de notes",
                "Justificatifs financiers (AVI)",
                "Lettre de motivation",
                "Photos normes consulaires",
                "Casier judiciaire",
                "Assurance voyage"
              ].map((doc, i) => (
                <div key={i} className="bg-white/10 p-4 rounded-xl text-sm font-bold border border-white/10 hover:bg-white/20 transition-all cursor-default">{doc}</div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Procedures;
