
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  useEffect(() => {
    document.title = "Nos Services - Boaz-Study | Solutions pour Étudiants";
  }, []);

  return (
    <div className="bg-white">
      <section className="py-20 px-6 border-b">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#003366] mb-6">Nos services</h1>
          <p className="text-xl text-gray-600">Explorez nos solutions adaptées à chaque étape de votre parcours académique.</p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-[#003366]">Solutions sur mesure pour chaque étape de votre voyage</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Certificat de virement bancaire irrévocable (AVI)',
                'Hébergement Recherche',
                'France Paiement Service',
                'Assurance Voyage',
                'Certificat de Logement',
                'Orientation Académique'
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-[#f8f9fa] rounded-lg border border-gray-100 font-semibold text-[#003366]">
                  <span className="text-[#28a745]">✓</span> {s}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-10 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-[#28a745] uppercase tracking-widest mb-4">Service Premium</div>
              <h3 className="text-2xl font-bold text-[#003366] mb-4">Certificat de virement bancaire irrévocable (AVI)</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Obtenez votre AVI dans les 24h pour prouver votre capacité financière. Notre processus est simple, rapide et entièrement sécurisé.
              </p>
            </div>
            <Link to="/services/avi" className="inline-block bg-[#003366] text-white px-8 py-3 rounded-md font-bold text-center hover:bg-blue-900">En savoir plus</Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: "Hébergement", desc: "Trouvez un logement adapté à vos besoins avant même votre arrivée." },
             { title: "Assurance", desc: "Une couverture santé complète pour vos études à l'étranger." },
             { title: "Orientation", desc: "Conseils d'experts pour choisir l'établissement qui vous correspond." }
           ].map((s, i) => (
             <div key={i} className="p-8 border border-gray-200 rounded-xl hover:border-[#28a745] transition-colors">
               <h3 className="text-xl font-bold text-[#003366] mb-4">{s.title}</h3>
               <p className="text-gray-600 text-sm">{s.desc}</p>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
