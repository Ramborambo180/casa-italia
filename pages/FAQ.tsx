
import React, { useEffect, useState } from 'react';

const FAQ: React.FC = () => {
  useEffect(() => {
    document.title = "FAQ | Boaz Study Dschang";
  }, []);

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "Quels sont les délais de traitement des visas ?", a: "Les délais varient selon le pays et le type de visa. Pour l'Italie, comptez entre 15 et 45 jours. Pour le Canada, cela peut être plus long (3 à 6 mois)." },
    { q: "Que faire en cas de refus de visa ?", a: "Boaz Study analyse les motifs du refus et vous accompagne pour une demande de recours ou une nouvelle soumission corrigée." },
    { q: "Comment suivre l'état de mon dossier ?", a: "Via votre espace client sur notre site et par des mises à jour régulières envoyées par nos conseillers." },
    { q: "Quels sont les frais de service ?", a: "Nos tarifs sont transparents et dépendent du package choisi. Contactez-nous pour un devis personnalisé à Dschang." },
    { q: "Aidez-vous pour le logement sur place ?", a: "Oui, nous avons des partenaires locaux, particulièrement en Italie, pour vous aider à trouver une chambre ou un appartement avant votre arrivée." }
  ];

  return (
    <div className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-20">
          <h1 className="text-5xl font-black text-[#001B39] mb-6">Foire Aux Questions</h1>
          <div className="h-1.5 w-24 bg-orange-500 mx-auto rounded-full mb-8"></div>
          <p className="text-xl text-gray-500">Réponses aux questions les plus fréquentes.</p>
        </header>

        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="border-2 border-gray-100 rounded-2xl overflow-hidden">
               <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full p-6 text-left flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
               >
                 <span className="font-bold text-[#001B39] text-lg">{f.q}</span>
                 <span className={`text-orange-500 font-bold transition-transform ${openIndex === i ? 'rotate-45' : ''}`}>+</span>
               </button>
               {openIndex === i && (
                 <div className="p-6 bg-gray-50 text-gray-600 leading-relaxed border-t border-gray-100">
                    {f.a}
                 </div>
               )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
