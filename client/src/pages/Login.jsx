import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Droplet, User, Building, ShieldAlert } from 'lucide-react';

const Login = () => {
    const [role, setRole] = useState('donor');
    const navigate = useNavigate();
    const { mockLogin } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate Loading
        setTimeout(() => {
            mockLogin(role);
            if (role === 'donor') navigate('/donor-dashboard');
            else if (role === 'hospital') navigate('/hospital-dashboard');
            else navigate('/patient-dashboard');
            setLoading(false);
        }, 1000);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-3xl border border-gray-100 shadow-2xl relative overflow-hidden">
                {/* Decorative Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blood-100/50 rounded-full blur-2xl -mr-16 -mt-16"></div>

                <div className="text-center mb-8 relative z-10">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blood-500 to-blood-700 rounded-2xl flex items-center justify-center mb-4 text-white shadow-lg shadow-blood-500/30 transform rotate-3">
                        <Droplet className="h-8 w-8 fill-current" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 font-display">Welcome Back</h2>
                    <p className="text-gray-500 mt-2">Access your emergency dashboard</p>
                </div>

                <form onSubmit={handleLogin} className="space-y-6 relative z-10">
                    <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 text-center">Select your Role</label>
                        <div className="grid grid-cols-3 gap-2 p-1 bg-gray-50 rounded-xl border border-gray-200">
                            {[
                                { id: 'donor', icon: User, label: 'Donor' },
                                { id: 'patient', icon: ShieldAlert, label: 'Patient' },
                                { id: 'hospital', icon: Building, label: 'Hospital' }
                            ].map((item) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setRole(item.id)}
                                    className={`flex flex-col items-center justify-center py-3 rounded-lg text-xs font-medium transition-all duration-300 ${role === item.id ? 'bg-white border border-gray-200 text-blood-600 shadow-md' : 'text-gray-500 hover:bg-white hover:text-gray-900'}`}
                                >
                                    <item.icon className={`h-5 w-5 mb-1 ${role === item.id ? 'text-blood-600' : 'text-gray-400'}`} />
                                    {item.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone / Email</label>
                        <input
                            type="text"
                            defaultValue="demo@example.com"
                            className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:border-blood-500 focus:ring-1 focus:ring-blood-500 transition placeholder-gray-400"
                            placeholder="Enter your email"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-gradient-to-r from-blood-600 to-blood-500 rounded-xl text-white font-bold hover:from-blood-500 hover:to-blood-400 transition shadow-lg shadow-blood-500/25 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Signing In...
                            </>
                        ) : "Secure Login"}
                    </button>
                </form>

                <p className="mt-8 text-center text-gray-500 text-sm">
                    Don't have an account? <Link to="/register" className="text-blood-500 font-semibold hover:text-blood-400 transition">Register now</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
