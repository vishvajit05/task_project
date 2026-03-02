import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight, Loader } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const { login, register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await register(name, email, password);
            }
            navigate('/dashboard');
        } catch (err) {
            setError(err);
        }
    };

    return (
        <PageTransition>
            <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-main)', padding: '2rem' }}>
                {/* Background blobs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass"
                    style={{ width: '100%', maxWidth: '420px', padding: '3rem', textAlign: 'center' }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 800 }}>
                        {isLogin ? 'Sign In' : 'Join Us'}
                    </h2>

                    {error && (
                        <div
                            role="alert"
                            aria-live="assertive"
                            style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem' }}
                        >
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {!isLogin && (
                            <input
                                type="text"
                                placeholder="Full Name"
                                aria-label="Full Name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                required
                            />
                        )}
                        <input
                            type="email"
                            placeholder="Email Address"
                            aria-label="Email Address"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            aria-label="Password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                            {isLogin ? <><ArrowRight size={18} /> Continue</> : <><User size={18} /> Create Account</>}
                        </button>
                    </form>

                    <p style={{ marginTop: '2rem', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button
                            type="button"
                            onClick={() => setIsLogin(!isLogin)}
                            style={{ background: 'none', color: 'var(--primary)', fontWeight: 'bold', marginLeft: '5px' }}
                        >
                            {isLogin ? 'Sign up' : 'Login'}
                        </button>
                    </p>

                    <Link to="/" style={{ color: 'var(--text-dim)', textDecoration: 'none', marginTop: '2rem', display: 'block', fontSize: '0.8rem' }}>
                        ← Back to home
                    </Link>
                </motion.div>
            </div>
        </PageTransition>
    );
};

export default Login;
