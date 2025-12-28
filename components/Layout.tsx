
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ChatAssistant from './ChatAssistant';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('casa_italia_auth');
    setIsLoggedIn(!!auth);
    window.scrollTo(0, 0);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('casa_italia_auth');
    setIsLoggedIn(false);
    navigate('/');
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Merci ! Nous vous contacterons prochainement à l'adresse : ${email}`);
    setEmail('');
  };

  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-red-100">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 h-24 flex items-center justify-between px-6 lg:px-12 border-b">
        <Link to="/" className="flex items-center group">
          <div className="flex flex-col items-start">
             <div className="flex items-center relative">
                {/* Logo Re-creation based on image */}
                <div className="flex items-center gap-1">
                   <span className="text-[#003B71] font-black text-4xl tracking-tighter uppercase italic">Casa</span>
                   
                   {/* Central Icon Person reaching for Star */}
                   <div className="relative w-10 h-14 flex flex-col items-center justify-center -mt-2">
                      <div className="absolute top-0 text-red-600 text-lg animate-pulse">★</div>
                      <div className="w-4 h-4 bg-red-600 rounded-full mt-4 border-2 border-white shadow-sm"></div>
                      <div className="w-1.5 h-8 bg-[#003B71] rounded-full -mt-0.5"></div>
                      <div className="absolute bottom-2 w-8 h-1 bg-red-600 rounded-full"></div>
                   </div>

                   <div className="flex flex-col">
                      <span className="text-[#003B71] text-[10px] font-black uppercase leading-none -ml-1">Consultancy</span>
                      <span className="text-[#CE2B37] font-black text-4xl tracking-tighter uppercase">Italia</span>
                   </div>
                </div>
                {/* Airplane underline effect */}
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-red-600 rounded-full overflow-hidden flex items-center">
                   <div className="w-4 h-full bg-[#003B71] flex items-center justify-center">
                      <span className="text-[8px] text-white">✈</span>
                   </div>
                </div>
             </div>
          </div>
        </Link>
        
        <nav className="hidden xl:flex items-center gap-8 text-sm font-bold text-[#001B39]">
          <Link to="/" className={location.pathname === '/' ? 'text-[#CE2B37]' : 'hover:text-[#CE2B37] transition-colors'}>Accueil</Link>
          <Link to="/services" className={location.pathname.startsWith('/services') ? 'text-[#CE2B37]' : 'hover:text-[#CE2B37] transition-colors'}>Services</Link>
          <Link to="/etudes-etranger" className={location.pathname === '/etudes-etranger' ? 'text-[#CE2B37]' : 'hover:text-[#CE2B37] transition-colors'}>Études</Link>
          <Link to="/procedures" className={location.pathname === '/procedures' ? 'text-[#CE2B37]' : 'hover:text-[#CE2B37] transition-colors'}>Procédures</Link>
          <Link to="/faq" className={location.pathname === '/faq' ? 'text-[#CE2B37]' : 'hover:text-[#CE2B37] transition-colors'}>FAQ</Link>
          <Link to="/a-propos" className={location.pathname === '/a-propos' ? 'text-[#CE2B37]' : 'hover:text-[#CE2B37] transition-colors'}>À propos</Link>
        </nav>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <button 
              onClick={handleLogout}
              className="bg-[#003B71] text-white font-bold px-6 py-3 rounded-xl hover:bg-red-700 transition-all shadow-lg"
            >
              Déconnexion
            </button>
          ) : (
            <Link to="/auth/login" className="bg-[#CE2B37] text-white font-bold px-6 py-3 rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-200">
              Mon compte
            </Link>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-24">
        {children}
      </main>

      {/* Floating Buttons */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        <button 
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="w-14 h-14 bg-[#003B71] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform ring-4 ring-white"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
        <a href="https://wa.me/237671345646" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform ring-4 ring-white">
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.516.903 3.44 1.42 5.239 1.421 5.453 0 9.889-4.436 9.892-9.891.002-2.646-1.03-5.131-2.906-7.01s-4.367-2.913-7.013-2.914c-5.453 0-9.888 4.437-9.892 9.892-.001 1.83.473 3.614 1.365 5.174l-1.074 3.92 4.02-1.054zm12.177-7.857c-.206-.103-1.214-.599-1.402-.666-.188-.067-.324-.101-.46.103s-.529.666-.648.804c-.119.137-.238.154-.444.051s-.868-.32-1.653-1.017c-.611-.544-1.023-1.217-1.143-1.423-.119-.206-.013-.317.09-.42s.205-.238.307-.357c.103-.119.137-.205.205-.341.067-.137.034-.256-.017-.359-.051-.103-.46-1.108-.63-1.521-.166-.402-.335-.347-.46-.353-.119-.006-.256-.007-.393-.007s-.358.051-.546.256c-.188.205-.717.701-.717 1.708 0 1.008.734 1.981.836 2.118.103.137 1.444 2.204 3.497 3.09.488.21.87.335 1.168.43.49.155.936.133 1.289.08.393-.059 1.214-.496 1.385-1.041.171-.544.171-1.008.12-1.108-.051-.103-.188-.168-.393-.271z" />
          </svg>
        </a>
      </div>

      {isChatOpen && <ChatAssistant onClose={() => setIsChatOpen(false)} />}

      {/* Footer */}
      <footer className="bg-[#0A1425] text-white pt-20 pb-10 px-6 lg:px-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-8 text-center md:text-left">
            <h3 className="text-2xl font-bold flex items-center justify-center md:justify-start gap-2">
               <div className="w-10 h-10 bg-[#CE2B37] rounded flex items-center justify-center italic text-xl ring-2 ring-white/20">C</div>
               <span className="tracking-tighter uppercase font-black">Casa Italia</span>
            </h3>
            <div>
              <h4 className="text-xl font-bold mb-4 text-[#CE2B37] uppercase tracking-widest text-sm">Contact</h4>
              <ul className="space-y-4 text-gray-300">
                <li className="flex items-center justify-center md:justify-start gap-3">
                  <span className="text-[#CE2B37]">📧</span> casaitalia.ka@gmail.com
                </li>
                <li className="flex items-center justify-center md:justify-start gap-3">
                  <span className="text-[#CE2B37]">📞</span> +237 671 345 646
                </li>
                <li className="flex items-center justify-center md:justify-start gap-3">
                  <span className="text-[#CE2B37]">📍</span> Dschang – Immeuble Dongo
                </li>
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8 text-[#CE2B37] uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-gray-300">
              <li><Link to="/a-propos" className="hover:text-[#CE2B37] flex items-center gap-2 transition-colors"><span>&gt;</span> À propos</Link></li>
              <li><Link to="/services" className="hover:text-[#CE2B37] flex items-center gap-2 transition-colors"><span>&gt;</span> Nos services</Link></li>
              <li><Link to="/etudes-etranger" className="hover:text-[#CE2B37] flex items-center gap-2 transition-colors"><span>&gt;</span> Études Italie/Chine</Link></li>
              <li><Link to="/procedures" className="hover:text-[#CE2B37] flex items-center gap-2 transition-colors"><span>&gt;</span> Procédures</Link></li>
              <li><Link to="/faq" className="hover:text-[#CE2B37] flex items-center gap-2 transition-colors"><span>&gt;</span> FAQ</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-xl font-bold mb-8 text-[#CE2B37] uppercase tracking-widest text-sm">Newsletter</h4>
            <p className="text-gray-400 mb-6">Inscrivez-vous pour recevoir les dernières opportunités de bourses en Italie et en Chine.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
               <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email" 
                className="flex-grow bg-white/5 border border-white/10 rounded-xl px-6 py-3 outline-none focus:border-[#CE2B37] transition-all"
               />
               <button type="submit" className="bg-[#CE2B37] text-white font-bold px-8 py-3 rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-900/20">
                  S'abonner
               </button>
            </form>
            <p className="text-[11px] text-gray-500 mt-6 font-bold uppercase tracking-[0.2em] border-l-2 border-[#CE2B37] pl-3">
               Agrément N° 001810/RDA/J06/SAAJPA/BAPP
            </p>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-gray-800 text-center text-[10px] font-bold uppercase tracking-widest text-gray-500">
          Droit d'auteur 2025 par © Casa Italia Consultancy - Tous droits réservés.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
