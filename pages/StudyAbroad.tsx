
import React, { useEffect } from 'react';

const StudyAbroad: React.FC = () => {
  useEffect(() => {
    document.title = "Études à l'étranger | Italie, France, Allemagne, Chine | Casa Italia";
  }, []);

  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-20">
          <h1 className="text-5xl font-black text-[#003B71] mb-6 uppercase tracking-tighter">Nos Destinations d'Excellence</h1>
          <div className="h-1.5 w-24 bg-[#CE2B37] mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-500 max-w-3xl mx-auto italic font-medium">Réalisez votre projet d'études internationales avec l'expertise Casa Italia Consultancy.</p>
        </header>

        {/* Destiantion: Italie */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 group">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-[#003B71] flex items-center gap-4">
              <span className="text-5xl">🇮🇹</span> Italie
            </h2>
            <div className="h-1 w-20 bg-green-600 rounded-full group-hover:w-40 transition-all duration-500"></div>
            <p className="text-gray-600 leading-relaxed text-lg">L'Italie est notre spécialité historique. Des bourses régionales (DSU) couvrant 100% des frais de scolarité plus une aide financière annuelle.</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Bourses Régionales DSU', 'Pré-inscription Universitaly', 'Dossier CAF/ISEE', 'Assistance Visa Consulaire'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#003B71] font-bold text-sm bg-gray-50 p-4 rounded-xl border-l-4 border-green-600">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-video bg-gray-100 rounded-[2.5rem] shadow-2xl overflow-hidden ring-8 ring-gray-50">
             <img 
              src="https://images.unsplash.com/photo-1516483642785-e91a5951a25e?auto=format&fit=crop&q=80&w=800" 
              alt="Études en Italie" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
             />
          </div>
        </div>

        {/* Destination: France */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 flex-row-reverse group">
          <div className="lg:order-2 space-y-8">
            <h2 className="text-4xl font-black text-[#003B71] flex items-center gap-4">
              <span className="text-5xl">🇫🇷</span> France
            </h2>
            <div className="h-1 w-20 bg-blue-600 rounded-full group-hover:w-40 transition-all duration-500"></div>
            <p className="text-gray-600 leading-relaxed text-lg">Un système académique prestigieux. Nous vous accompagnons pour Campus France et la recherche de logements étudiants.</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Procédure Campus France', 'Admission L1/L2/L3', 'Recherche Logement CROUS', 'Attestation AVI Express'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#003B71] font-bold text-sm bg-gray-50 p-4 rounded-xl border-l-4 border-blue-600">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:order-1 aspect-video bg-gray-100 rounded-[2.5rem] shadow-2xl overflow-hidden ring-8 ring-gray-50">
             <img 
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800" 
              alt="Études en France" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
             />
          </div>
        </div>

        {/* Destination: Allemagne */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32 group">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-[#003B71] flex items-center gap-4">
              <span className="text-5xl">🇩🇪</span> Allemagne
            </h2>
            <div className="h-1 w-20 bg-yellow-600 rounded-full group-hover:w-40 transition-all duration-500"></div>
            <p className="text-gray-600 leading-relaxed text-lg">Études gratuites dans les universités publiques. Idéal pour les ingénieurs et les scientifiques camerounais.</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Uni-Assist Application', 'Compte Bloqué (Sperrkonto)', 'Cours d\'Allemand intensifs', 'Visa Étudiant D-Visa'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#003B71] font-bold text-sm bg-gray-50 p-4 rounded-xl border-l-4 border-yellow-600">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="aspect-video bg-gray-100 rounded-[2.5rem] shadow-2xl overflow-hidden ring-8 ring-gray-50">
             <img 
              src="https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800" 
              alt="Études en Allemagne" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
             />
          </div>
        </div>

        {/* Destination: Chine */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-10 group">
          <div className="lg:order-2 space-y-8">
            <h2 className="text-4xl font-black text-[#003B71] flex items-center gap-4">
              <span className="text-5xl">🇨🇳</span> Chine
            </h2>
            <div className="h-1 w-20 bg-red-600 rounded-full group-hover:w-40 transition-all duration-500"></div>
            <p className="text-gray-600 leading-relaxed text-lg">La puissance technologique mondiale. Bourses complètes incluant logement et argent de poche mensuel.</p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Bourse CSC / Province', 'Admission Master & PhD', 'JW201 / JW202 Processing', 'Orientation pré-départ'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-[#003B71] font-bold text-sm bg-gray-50 p-4 rounded-xl border-l-4 border-red-600">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:order-1 aspect-video bg-gray-100 rounded-[2.5rem] shadow-2xl overflow-hidden ring-8 ring-gray-50">
             <img 
              src="https://images.unsplash.com/photo-1540655037529-dec987208707?auto=format&fit=crop&q=80&w=800" 
              alt="Études en Chine" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
             />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyAbroad;
