
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  useEffect(() => {
    document.title = "Se connecter - Casa Italia Consultancy";
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('casa_italia_auth', JSON.stringify({ email: formData.email }));
      setLoading(false);
      navigate('/');
    }, 1200);
  };

  return (
    <div className="bg-[#f8f9fa] min-h-[calc(100vh-6rem)] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 md:p-14 border border-gray-100">
        <div className="text-center mb-10">
           <h1 className="text-3xl font-black text-[#003B71] mb-2 uppercase tracking-tighter">Connexion</h1>
           <p className="text-gray-400 text-sm font-medium">Bon retour parmi nous</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-[#003B71] uppercase tracking-[0.2em] ml-2">Email</label>
            <input 
              type="email" 
              required 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 focus:border-[#CE2B37] outline-none transition-all font-medium text-[#003B71]"
              placeholder="votre@email.com"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-[#003B71] uppercase tracking-[0.2em] ml-2">Mot de passe</label>
            <input 
              type="password" 
              required 
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 focus:border-[#CE2B37] outline-none transition-all font-medium text-[#003B71]"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#003B71] text-white py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-[#CE2B37] transition-all shadow-xl shadow-blue-900/10 disabled:opacity-50"
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <div className="mt-12 pt-8 border-t border-gray-50 space-y-4 text-center">
          <p className="text-sm font-bold text-gray-500">
            Pas encore de compte ? <Link to="/auth/register" className="text-[#CE2B37] hover:underline">Créer mon compte</Link>
          </p>
          <Link to="/" className="inline-block text-[10px] font-black text-[#003B71] uppercase tracking-widest hover:text-[#CE2B37] transition-colors">Retour à l'accueil</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
