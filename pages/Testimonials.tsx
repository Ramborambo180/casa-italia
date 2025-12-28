
import React, { useEffect } from 'react';

const Testimonials: React.FC = () => {
    useEffect(() => {
        document.title = "Témoignages Réussis - Boaz-Study";
    }, []);

    const videoTestimonials = [
        {
            id: 'GZNqA8kaHCY',
            title: 'Témoignage Réussi 1',
            description: "Découvrez comment nous avons aidé cet étudiant à réaliser son projet d'études."
        },
        {
            id: 'X_UcYD_VP5E',
            title: 'Témoignage Réussi 2',
            description: "Une réussite de plus avec l'accompagnement personnalisé de Boaz-Study."
        },
        {
            id: 'xvd-3iDPTmU',
            title: 'Témoignage Réussi 3',
            description: "De l'orientation à l'installation, un parcours sans faute."
        },
        {
            id: 'rBI6oGqHTEU',
            title: 'Témoignage Réussi 4',
            description: "La satisfaction de nos étudiants est notre plus grande fierté."
        }
    ];

    return (
        <div className="bg-[#f8f9fa] py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-[#003366] mb-6">Témoignages Réussis</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Découvrez les parcours de réussite de nos étudiants. Des témoignages authentiques qui illustrent notre engagement et notre expertise.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {videoTestimonials.map((video, i) => (
                        <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col h-full border border-gray-100">
                            <div className="aspect-[9/16] relative bg-black">
                                <iframe
                                    className="absolute inset-0 w-full h-full"
                                    src={`https://www.youtube.com/embed/${video.id}`}
                                    title={video.title}
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-[#003366] mb-3">{video.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed flex-grow">
                                    {video.description}
                                </p>
                                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between">
                                    <span className="text-[#28a745] font-bold text-xs uppercase tracking-widest">Vérifié</span>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <svg key={star} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-20 bg-gradient-to-r from-[#003366] to-[#004080] rounded-3xl p-12 text-white text-center shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6">Prêt à commencer votre propre réussite ?</h2>
                        <p className="text-blue-100 mb-10 max-w-2xl mx-auto text-lg">
                            Rejoignez des centaines d'étudiants qui ont fait confiance à Boaz-Study pour leur projet d'études à l'étranger.
                        </p>
                        <button className="bg-[#28a745] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#218838] transition-all hover:scale-105 shadow-lg">
                            Contactez-nous aujourd'hui
                        </button>
                    </div>
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-blue-400 opacity-10 rounded-full blur-3xl"></div>
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
