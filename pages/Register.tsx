
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Créer mon compte - Casa Italia Consultancy";
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas.");
      return;
    }
    
    setLoading(true);
    // Mocking account creation
    setTimeout(() => {
      localStorage.setItem('casa_italia_auth', JSON.stringify({ email: formData.email }));
      setLoading(false);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="bg-[#f8f9fa] min-h-[calc(100vh-6rem)] flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl p-10 md:p-14 border border-gray-100">
        <div className="text-center mb-10">
           <div className="inline-block p-4 bg-red-100 rounded-2xl mb-6">
              <span className="text-[#CE2B37] font-black text-2xl uppercase italic tracking-tighter">C.I.C</span>
           </div>
           <h1 className="text-3xl font-black text-[#003B71] mb-2 uppercase tracking-tighter">Créer mon compte</h1>
           <p className="text-gray-400 text-sm font-medium">Rejoignez Casa Italia pour suivre vos bourses</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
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

          <div className="space-y-1">
            <label className="text-[10px] font-black text-[#003B71] uppercase tracking-[0.2em] ml-2">Confirmer le mot de passe</label>
            <input 
              type="password" 
              required 
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              className="w-full bg-gray-50 border-2 border-transparent rounded-2xl px-6 py-4 focus:border-[#CE2B37] outline-none transition-all font-medium text-[#003B71]"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#003B71] text-white py-5 rounded-2xl font-black text-sm tracking-widest uppercase hover:bg-[#CE2B37] transition-all shadow-xl shadow-blue-900/10 disabled:opacity-50"
          >
            {loading ? 'Création en cours...' : 'Créer mon compte'}
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-sm font-bold text-gray-500">
            Déjà un compte ? <Link to="/auth/login" className="text-[#CE2B37] hover:underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
