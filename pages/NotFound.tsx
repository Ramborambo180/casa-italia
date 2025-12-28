
import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC<{ message?: string }> = ({ message = "Aucun contenu trouvé" }) => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-8">
        <span className="text-4xl text-gray-300">!</span>
      </div>
      <h1 className="text-3xl font-extrabold text-[#003366] mb-4">{message}</h1>
      <p className="text-gray-500 mb-10 max-w-md mx-auto">
        Désolé, cette page est actuellement indisponible ou le contenu recherché n'existe pas encore.
      </p>
      <Link to="/" className="inline-block bg-[#003366] text-white px-8 py-3 rounded-md font-bold hover:bg-blue-900">
        Retour à l'accueil
      </Link>
    </div>
  );
};

export default NotFound;
