
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const [email, setEmail] = useState('');
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  useEffect(() => {
    document.title = "Casa Italia Consultancy | Étudier en Europe et en Asie avec bourse";
  }, []);

  // Logos basés sur les images fournies par l'utilisateur
  const partnerLogos = [
    { name: "Roma Tre", url: "https://upload.wikimedia.org/wikipedia/it/thumb/c/ca/Logo_Roma_Tre.svg/1200px-Logo_Roma_Tre.svg.png" },
    { name: "Università della Tuscia", url: "https://unitus.it/wp-content/uploads/2021/04/Logo_Unitus_Orizzontale_Blu.png" },
    { name: "Boaz Study", url: "https://api.dicebear.com/7.x/initials/svg?seed=BS&backgroundColor=003B71&fontFamily=Arial&fontWeight=900" }, 
    { name: "Incontri", url: "https://api.dicebear.com/7.x/initials/svg?seed=IN&backgroundColor=CE2B37" }
  ];

  // YouTube Shorts video IDs provided by the user
  const testimonialVideos = [
    { title: "Visa Obtenu - Italie", id: "GZNqA8kaHCY" },
    { title: "Réussite Étudiante", id: "X_UcYD_VP5E" },
    { title: "Départ pour l'Europe", id: "xvd-3iDPTmU" },
    { title: "Témoignage Direct", id: "rBI6oGqHTEU" }
  ];

  const closeVideo = () => setActiveVideoId(null);

  return (
    <div className="overflow-hidden">
      {/* Video Modal Widget */}
      {activeVideoId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in">
          <button 
            onClick={closeVideo}
            className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-all z-[110]"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="w-full max-w-sm md:max-w-md aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl relative">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative bg-white pt-20 lg:pt-32 pb-32 px-6 lg:px-20 overflow-hidden">
        <div className="absolute top-20 right-0 w-full lg:w-2/3 h-full opacity-[0.03] pointer-events-none grayscale">
           <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
              <path d="M500 100L900 900L500 750L100 900L500 100Z" fill="#003B71" />
           </svg>
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
          <div className="flex-1 space-y-8">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                 <span className="inline-block bg-red-100 text-[#CE2B37] px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">Casa Italia Consultancy</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black text-[#003B71] leading-tight">
                Étudier en <span className="text-[#CE2B37]">Italie</span>, <span className="text-blue-600">France</span>, <span className="text-yellow-600">Allemagne</span> & <span className="text-green-600">Chine</span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-500 font-medium leading-relaxed max-w-2xl">
                L'expert numéro 1 à Dschang pour votre admission avec bourse. Accompagnement complet de A à Z.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/auth/register" className="bg-[#CE2B37] text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-red-700 transition-all shadow-xl shadow-red-200">
                Créer mon compte <span>→</span>
              </Link>
              <a href="tel:+237671345646" className="border-2 border-[#003B71] text-[#003B71] px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#003B71] hover:text-white transition-all">
                Nous appeler
              </a>
            </div>
          </div>
          
          <div className="flex-1 relative">
            <div className="relative w-full aspect-square max-w-xl mx-auto group">
               <div className="absolute inset-0 border-4 border-dashed border-[#CE2B37]/20 rounded-full animate-spin-slow"></div>
               <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4/5 h-4/5 bg-white rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl relative rotate-2 transition-transform group-hover:rotate-0">
                     <img 
                      src="https://images.unsplash.com/photo-1527838832702-585f23df82a7?auto=format&fit=crop&q=80&w=800" 
                      alt="Étudiants Casa Italia en Europe" 
                      className="w-full h-full object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-[#003B71]/60 to-transparent"></div>
                     <div className="absolute bottom-10 left-10 text-white font-black text-2xl uppercase italic">Destination Europe !</div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-center text-[#003B71] font-black text-sm uppercase tracking-[0.5em] mb-16">Nos Partenaires Officiels</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center">
             {partnerLogos.map((p, i) => (
               <div key={i} className="flex flex-col items-center justify-center group gap-4">
                 <div className="h-24 w-full flex items-center justify-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100 group-hover:shadow-md transition-all">
                    <img src={p.url} alt={p.name} className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                 </div>
                 <span className="text-[10px] font-black text-[#003B71] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">{p.name}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Testimonials Video Widget Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-[#003B71] mb-4">Témoignages Réussis</h2>
            <div className="h-1.5 w-20 bg-[#CE2B37] mx-auto rounded-full"></div>
            <p className="mt-6 text-gray-500 max-w-2xl mx-auto italic">Cliquez sur une vidéo pour la visionner instantanément sur cette page.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {testimonialVideos.map((v, i) => (
              <div 
                key={i} 
                onClick={() => setActiveVideoId(v.id)}
                className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 aspect-[9/16] relative group cursor-pointer hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                {/* Custom Video Thumbnail Widget */}
                <div className="w-full h-full relative overflow-hidden">
                   <img 
                    src={`https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`} 
                    alt={v.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-[#003B71]/90 via-transparent to-transparent"></div>
                </div>
                
                {/* Play Button Widget Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-16 h-16 bg-[#CE2B37] text-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-125 transition-transform duration-300">
                      <svg className="w-8 h-8 ml-1" fill="currentColor" viewBox="0 0 20 20">
                         <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.333-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                      </svg>
                   </div>
                </div>

                {/* Info Text */}
                <div className="absolute bottom-6 left-6 right-6">
                   <div className="bg-[#CE2B37] w-8 h-1 mb-2 rounded-full"></div>
                   <p className="text-white font-black text-xs uppercase tracking-widest">{v.title}</p>
                   <p className="text-white/60 text-[10px] font-bold uppercase mt-1">Lecture immédiate</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Location - Siège de Dschang */}
      <section className="py-24 px-6 bg-[#F8FAFC] overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
           <div className="flex-1 relative">
             <div className="aspect-square bg-white rounded-[3rem] shadow-2xl relative overflow-hidden ring-8 ring-white/50 group">
               <img 
                src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800" 
                alt="Bureau Casa Italia Dschang" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
               />
               <div className="absolute inset-0 bg-[#003B71]/10"></div>
               <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-md p-6 rounded-2xl shadow-2xl border border-gray-100">
                  <div className="flex items-center gap-3 mb-2">
                     <span className="w-3 h-3 bg-red-600 rounded-full animate-ping"></span>
                     <p className="text-[#003B71] font-black text-base uppercase tracking-widest">Siège de Dschang</p>
                  </div>
                  <p className="text-gray-500 text-xs font-medium">Immeuble Dongo – Venez nous rencontrer du Lundi au Samedi.</p>
               </div>
             </div>
           </div>
           
           <div className="flex-1 space-y-12">
              <div className="space-y-4">
                 <h2 className="text-4xl font-black text-[#003B71]">Contactez <br/><span className="text-[#CE2B37]">L'Expert à Dschang</span></h2>
                 <div className="h-1.5 w-20 bg-green-600 rounded-full"></div>
              </div>
              <div className="space-y-8">
                <div className="p-8 bg-white rounded-3xl border border-gray-100 space-y-6 shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-[#003B71] text-white rounded-xl flex items-center justify-center shadow-lg text-xl">📞</div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Appel & WhatsApp</p>
                            <p className="text-2xl font-black text-[#003B71]">+237 671 345 646</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-[#CE2B37] text-white rounded-xl flex items-center justify-center shadow-lg text-xl">✉️</div>
                        <div>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">E-mail</p>
                            <p className="text-2xl font-black text-[#003B71]">casaitalia.ka@gmail.com</p>
                        </div>
                    </div>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
