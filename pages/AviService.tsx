
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const AviService: React.FC = () => {
  useEffect(() => {
    document.title = "Certificat AVI - Boaz-Study | Attestation de Virement Irrévocable";
  }, []);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#003366] py-24 px-6 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Certificat de transfert irrévocable (AVI)</h1>
          <p className="text-xl text-blue-100 mb-10">Obtenez votre certificat bancaire essentiel pour étudier à l'étranger en moins de 24 heures.</p>
          <Link to="/" className="inline-block bg-[#28a745] text-white px-10 py-4 rounded-md font-bold text-lg hover:bg-[#218838]">Obtenez mon AVI</Link>
        </div>
      </section>

      {/* Definition */}
      <section className="py-20 px-6 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-[#003366] mb-8">Qu'est-ce qu'un certificat de transfert irrévocable?</h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          Le certificat de virement irrévocable (AVI) ou garantie bancaire pour étudier à l’étranger est un document de confirmation des dépôts mensuels de virement émis par toute banque ou institution financière. Il vous permet de prouver vos moyens de subsistance au consulat pour votre demande de visa étudiant.
        </p>
      </section>

      {/* Benefits */}
      <section className="py-20 px-6 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] mb-12 text-center">Avantages du choix de Boaz-Study</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Vitesse garantie', desc: 'Votre AVI est livré dans les 24 heures après la validation du paiement.' },
              { title: 'Processus 100% en ligne', desc: 'Éviter les voyages et les procédures administratives fastidieuses.' },
              { title: 'Équipe d\'experts', desc: 'Nos conseillers vérifient soigneusement votre demande.' },
              { title: 'Document officiel', desc: 'Notre certificat répond à toutes les normes internationales.' },
              { title: 'Support personnalisé', desc: 'Un conseiller dédié suit votre cas pas à pas.' },
              { title: 'Zone client sécurisée', desc: 'Accédez à vos documents depuis votre espace personnel.' }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold text-[#003366] mb-3 uppercase tracking-tight">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#003366] mb-16 text-center">Comment ça marche ?</h2>
        <div className="space-y-12">
          {[
            { title: 'Remplissez le formulaire', desc: 'Fournir vos informations personnelles (nom, email, téléphone) ainsi que le montant à certifier.' },
            { title: 'Génération et paiement Pro-forma', desc: 'Un pro-forma vous est envoyé. Effectuez le paiement par dépôt ou virement.' },
            { title: 'Validation et traitement', desc: 'Dès réception de votre justificatif, notre équipe valide et génère l’AVI.' },
            { title: 'Réception de documents', desc: 'L\'AVI vous est envoyé par e-mail et disponible en téléchargement.' }
          ].map((step, i) => (
            <div key={i} className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
              <div className="w-16 h-16 bg-[#28a745] text-white rounded-full flex items-center justify-center font-bold text-2xl flex-shrink-0">
                {i + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#003366] mb-2">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-[#f8f9fa]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-[#003366] mb-12 text-center">Foire aux questions</h2>
          <div className="space-y-4">
            {[
              "Que se passe-t-il si mon paiement est refusé?",
              "L'AVI est-il reconnu par toutes les ambassades ?",
              "Le montant peut-il être modifié après avoir demandé l'AVI?",
              "Quels documents dois-je fournir pour obtenir mon AVI?",
              "Quels sont les frais exacts pour un AVI?"
            ].map((q, i) => (
              <div key={i} className="bg-white p-6 rounded-lg border border-gray-200">
                <h4 className="font-bold text-[#003366] flex justify-between cursor-pointer">
                  {q} <span>+</span>
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6 text-center">
        <h2 className="text-3xl font-bold text-[#003366] mb-6">Prêt à sécuriser votre séjour à l'étranger?</h2>
        <p className="text-gray-600 mb-10">Obtenez votre certificat de transfert irrévocable en moins de 24 heures.</p>
        <Link to="/" className="inline-block bg-[#003366] text-white px-10 py-4 rounded-md font-bold text-lg hover:bg-blue-900 transition-transform hover:scale-105">Commencer maintenant</Link>
      </section>
    </div>
  );
};

export default AviService;
