
import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

const Pricing: React.FC = () => {
  const [searchParams] = useSearchParams();
  const countryParam = searchParams.get('country') || 'france';
  const countries = ['France', 'Belgique', 'Canada', 'Chine', 'Allemagne', 'Italie'];
  const [activeTab, setActiveTab] = useState('paquets');

  useEffect(() => {
    document.title = `Tarifs ${countryParam.charAt(0).toUpperCase() + countryParam.slice(1)} - Boaz-Study`;
  }, [countryParam]);

  if (countryParam.toLowerCase() !== 'france') {
    return (
      <div className="bg-white min-h-screen">
        <section className="py-16 px-6 border-b bg-[#f8f9fa]">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-[#003366] mb-8 uppercase tracking-tighter">Prix {countryParam}</h1>
            <nav className="flex flex-wrap justify-center gap-4">
              {countries.map(c => (
                <Link key={c} to={`/tarifs?country=${c.toLowerCase()}`} className={`px-4 py-2 rounded-full text-xs font-bold border-2 transition-all ${countryParam.toLowerCase() === c.toLowerCase() ? 'bg-[#003366] text-white border-[#003366]' : 'text-gray-400 border-gray-100 hover:border-gray-200'}`}>
                  {c}
                </Link>
              ))}
            </nav>
          </div>
        </section>
        <section className="py-24 px-6 text-center">
          <div className="max-w-md mx-auto p-12 bg-[#f8f9fa] border border-dashed border-gray-200 rounded-2xl">
            <h2 className="text-xl font-bold text-[#003366] mb-4 uppercase">Aucune tarification trouvée pour ce pays</h2>
            <p className="text-gray-400 text-sm">Insuffisamment de contenu pertinent</p>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white pb-20">
      <section className="bg-[#f8f9fa] py-20 px-6 border-b">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-[#003366] mb-6">Prix France</h1>
          <p className="text-xl text-[#28a745] font-bold italic mb-12">
            Accédez plus, tout en dépensant moins... un service sur mesure qui répond aux besoins des étudiants étrangers en France !!
          </p>
          <nav className="flex flex-wrap justify-center gap-3">
            {countries.map(c => (
              <Link key={c} to={`/tarifs?country=${c.toLowerCase()}`} className={`px-6 py-2 rounded-full text-xs font-bold border-2 transition-all ${countryParam.toLowerCase() === c.toLowerCase() ? 'bg-[#003366] text-white border-[#003366]' : 'text-gray-400 border-gray-100 hover:border-gray-300'}`}>
                {c}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex justify-center gap-10 mb-16 text-sm font-bold uppercase tracking-widest text-gray-400 border-b border-gray-100 pb-4">
          <button onClick={() => setActiveTab('paquets')} className={`${activeTab === 'paquets' ? 'text-[#003366] border-b-2 border-[#003366]' : ''} pb-4 transition-all`}>Paquets complets</button>
          <button onClick={() => setActiveTab('carte')} className={`${activeTab === 'carte' ? 'text-[#003366] border-b-2 border-[#003366]' : ''} pb-4 transition-all`}>À la carte</button>
          <button onClick={() => setActiveTab('services')} className={`${activeTab === 'services' ? 'text-[#003366] border-b-2 border-[#003366]' : ''} pb-4 transition-all`}>Services</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-2xl border-2 border-[#003366] relative flex flex-col">
            <div className="absolute top-0 right-0 bg-[#003366] text-white px-4 py-1 text-[10px] font-bold rounded-bl-lg">RECOMMANDÉ</div>
            <h3 className="text-xl font-bold text-[#003366] mb-2 uppercase">Paquet de base essentiel</h3>
            <p className="text-gray-400 text-sm mb-8">pour les études internationales</p>
            <div className="mb-8">
              <span className="text-4xl font-black text-[#28a745]">430€</span>
              <span className="text-gray-400 ml-2">/ 282 500 FCFA</span>
            </div>
            <p className="text-xs text-gray-400 mb-8 italic">Paiement par carte de crédit sécurisée</p>
            <div className="flex-grow space-y-4 mb-10">
              <h4 className="font-bold text-xs text-[#003366] uppercase border-b pb-2">Mes droits</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                <li className="flex gap-2"><span>•</span> Attestation de Virement Irrévocable (AVI)</li>
                <li className="flex gap-2"><span>•</span> Assurance voyage</li>
                <li className="flex gap-2"><span>•</span> Orientation académique de base</li>
                <li className="flex gap-2"><span>•</span> Support par email</li>
                <li className="flex gap-2"><span>•</span> de report de la norme</li>
              </ul>
            </div>
            <button className="w-full bg-[#003366] text-white py-4 rounded-lg font-bold hover:bg-blue-900 transition-all uppercase text-sm tracking-widest">Je recommande les prix</button>
          </div>

          <div className="bg-[#f8f9fa] p-10 rounded-2xl border border-gray-200 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#003366] mb-8 uppercase">Premium All-inclusive</h3>
              <p className="text-gray-600 mb-10 leading-relaxed italic">Solutions complètes personnalisées pour votre projet de vie.</p>
              <ul className="space-y-3 text-sm text-gray-500 mb-12">
                <li>• Recherche de logement</li>
                <li>• Assistance administrative visa</li>
                <li>• Accueil aéroport</li>
                <li>• Installation locale</li>
              </ul>
            </div>
            <button className="w-full border-2 border-[#003366] text-[#003366] py-4 rounded-lg font-bold hover:bg-[#003366] hover:text-white transition-all uppercase text-sm tracking-widest">Contactez un conseiller</button>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f9fa] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-[#003366] text-center mb-16 uppercase tracking-tight">Foire aux questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="font-bold text-[#003366] mb-2">Qu'est-ce qu'un certificat de transfert irrévocable (AVI)?</h3>
              <p className="text-gray-600 text-sm leading-relaxed">L’AVI est un document officiel qui vous certifie disposer des fonds nécessaires pour financer vos études à l’étranger. Il est souvent nécessaire dans le cadre du processus de demande de visa étudiant.</p>
            </div>
            <div>
              <h3 className="font-bold text-[#003366] mb-2">Comment fonctionne la recherche de logement ?</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Notre service de recherche de logement comprend l'identification d'options adaptées à votre budget et à vos préférences, vous mettant en relation avec des propriétaires, l'aide à la préparation de la demande et les procédures administratives liées au logement.</p>
            </div>
            <div>
              <h3 className="font-bold text-[#003366] mb-2">Quelles sont les procédures administratives incluses dans vos colis ?</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Selon le forfait choisi, nous traitons diverses procédures telles que l'ouverture d'un compte bancaire, la souscription d'assurance, l'inscription à la sécurité sociale des étudiants et d'autres formalités nécessaires à votre règlement.</p>
            </div>
            <div>
              <h3 className="font-bold text-[#003366] mb-2">Comment fonctionne le service de paiement ?</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Notre service de paiement vous permet de payer les frais de scolarité et autres dépenses en monnaie locale à partir de votre pays d'origine, avec des frais transparents et des taux de change avantageux.</p>
            </div>
            <div>
              <h3 className="font-bold text-[#003366] mb-2">Puis-je personnaliser un paquet selon mes besoins?</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Absolument ! Contactez-nous pour discuter de vos besoins spécifiques, et nous créerons une solution personnalisée adaptée à votre situation.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-[#003366] mb-6">Avez-vous des besoins spécifiques?</h2>
        <p className="text-gray-500 mb-10">Nos conseillers sont prêts à créer une offre personnalisée pour vous</p>
        <button className="bg-[#28a745] text-white px-10 py-4 rounded-lg font-bold hover:bg-[#218838] transition-all">Demandez un devis personnalisé</button>
      </section>
    </div>
  );
};

export default Pricing;
