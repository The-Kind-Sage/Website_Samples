import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminLogin, seedAdmin } from '../../utils/api';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const response = await adminLogin(username, password);
        localStorage.setItem('adminToken', response.token);
        localStorage.setItem('adminUsername', response.username);
        navigate('/admin');
      } else {
        await seedAdmin(username, password);
        setError('Admin created! Please login.');
        setIsLogin(true);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A14] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-[#0A0A14] border border-white/10 rounded-2xl p-8 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black text-white uppercase tracking-tighter">
              {isLogin ? 'Admin Login' : 'Create Admin'}
            </h1>
            <p className="text-white/40 text-sm font-mono">
              {isLogin ? 'Enter your credentials to access the dashboard' : 'Create your admin account'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-2">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 focus:bg-indigo-500/5 outline-none transition-all placeholder:text-white/20"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="text-[10px] font-mono uppercase tracking-widest text-white/40 block mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-indigo-500 focus:bg-indigo-500/5 outline-none transition-all placeholder:text-white/20"
                placeholder="Enter password"
              />
            </div>

            {error && (
              <div className={`p-3 rounded-xl text-sm ${error.includes('created') ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : isLogin ? 'Login' : 'Create Admin'}
            </button>
          </form>

          <div className="text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setError('');
              }}
              className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
            >
              {isLogin ? "Don't have an admin account? Create one" : 'Already have an account? Login'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
