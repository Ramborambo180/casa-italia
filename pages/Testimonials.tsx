
import React, { useEffect } from 'react';

const Testimonials: React.FC = () => {
  useEffect(() => {
    document.title = "Témoignages - Boaz-Study | Ce que nos étudiants disent";
  }, []);

  const reviews = [
    {
      initials: 'AD',
      name: 'Amadou Diallo',
      role: 'Étudiant en ingénierie',
      text: "Boaz-Study m'a aidé à obtenir mon visa pour la France en un temps record. Leur expertise a été inestimable pour naviguer dans la complexité administrative."
    },
    {
      initials: 'FN',
      name: 'Fatou Ndiaye',
      role: 'Étudiante en affaires',
      text: "L’équipe de Boaz m’a accompagnée du choix de mon école à l’obtention de mon logement à Lyon. Un service complet et professionnel !"
    },
    {
      initials: 'KM',
      name: 'Kofi Mensah',
      role: 'Étudiant en médecine',
      text: "Grâce à Boaz-Study, j’ai pu obtenir mon certificat AVI et logement en quelques jours seulement. Je recommande vivement leurs services."
    },
    {
      initials: 'AM',
      name: 'Aisha Mohammed',
      role: 'Law Student',
      text: "Le service d'orientation m'a aidé à trouver le programme parfait pour mes objectifs de carrière. Le suivi personnalisé était excellent."
    }
  ];

  return (
    <div className="bg-[#f8f9fa] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-[#003366] mb-4">Ce que nos étudiants disent</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez les expériences de nos étudiants qui ont terminé avec succès leurs projets d'études à l'étranger. Des témoignages authentiques de différents pays.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <p className="text-gray-600 italic text-lg mb-8 leading-relaxed">"{rev.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#003366] text-white rounded-full flex items-center justify-center font-bold">{rev.initials}</div>
                <div>
                  <h4 className="font-bold text-[#003366]">{rev.name}</h4>
                  <p className="text-xs text-[#28a745] font-bold uppercase tracking-widest">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-[#003366] rounded-2xl p-12 text-white text-center">
          <h2 className="text-2xl font-bold mb-6">Êtes-vous un étudiant qui souhaite partager votre expérience ?</h2>
          <button className="bg-[#28a745] text-white px-8 py-3 rounded-md font-bold hover:bg-[#218838]">Partagez votre témoignage</button>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
