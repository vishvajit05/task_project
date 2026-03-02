import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle, Clock, Zap, Shield, Layout, Filter, Search, PlusCircle, Trash2, ChevronRight } from 'lucide-react';
import PageTransition from '../components/layout/PageTransition';

const Landing = () => {
    const navigate = useNavigate();

    return (
        <PageTransition>
            <div role="main" className="landing-page" style={{ background: 'var(--bg-main)', minHeight: '100vh', color: 'white', overflowX: 'hidden' }}>
                {/* Navigation */}
                <header style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="glass" style={{ padding: '0.4rem 1rem', display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.9rem', marginBottom: '2rem' }}>
                            <Zap size={14} color="var(--primary)" />
                            <span>Productivity redefined</span>
                        </span>
                        <h1 style={{ fontSize: '4.5rem', fontWeight: 900, marginBottom: '1.5rem', lineHeight: 1.1 }}>
                            Master your workflow <br />
                            with <span style={{ background: 'linear-gradient(90deg, #6366f1, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>TaskFlow</span>
                        </h1>
                        <p style={{ fontSize: '1.25rem', color: 'var(--text-dim)', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: 1.6 }}>
                            The minimalist, lightning-fast sanctuary for your projects. Reduce friction, focus deeper, and celebrate every checkmark.
                        </p>

                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                            <button className="btn-primary" aria-label="Start for free and go to login" onClick={() => navigate('/login')} style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                Start for Free <ChevronRight size={20} aria-hidden="true" />
                            </button>
                            <button className="glass" aria-label="View live demo of TaskFlow" style={{ padding: '0.75rem 1.7rem', color: 'white', fontWeight: 500 }}>
                                Live Demo
                            </button>
                        </div>
                    </motion.div>
                </header>

                <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginTop: '8rem', padding: '0 2rem', maxWidth: '1200px', margin: '8rem auto 0 auto' }}>
                    <FeatureCard
                        icon={<Shield color="#10b981" />}
                        title="Bank-grade Security"
                        desc="Your tasks are yours alone. End-to-end encryption for every project."
                    />
                    <FeatureCard
                        icon={<Target color="#6366f1" />}
                        title="Precision Kanban"
                        desc="Highly interactive boards that react to your touch and drag."
                    />
                    <FeatureCard
                        icon={<Zap color="#f59e0b" />}
                        title="Zero Latency"
                        desc="Local-first updates mean you never wait for a spinner."
                    />
                </section>

                <div style={{ marginTop: '10rem', opacity: 0.4, display: 'flex', justifyContent: 'center', gap: '3rem' }}>
                    <strong>TRUSTED BY TEAMS AT</strong>
                    <span>RESONATE</span>
                    <span>AEROME</span>
                    <span>MINDSPACE</span>
                </div>

                {/* Footer */}
                <footer style={{ padding: '4rem 2rem', textAlign: 'center', borderTop: '1px solid var(--border-glass)', background: 'rgba(0,0,0,0.3)', marginTop: '10rem' }}>
                    <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>© 2026 TaskFlow. Built for peak performance.</p>
                </footer>
            </div>
        </PageTransition>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <motion.div
        whileHover={{ translateY: -10 }}
        className="glass"
        style={{ padding: '2.5rem', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1rem' }}
    >
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '0.75rem', borderRadius: '12px', width: 'fit-content' }}>
            {icon}
        </div>
        <h3 style={{ fontSize: '1.4rem' }}>{title}</h3>
        <p style={{ color: 'var(--text-dim)', lineHeight: 1.5 }}>{desc}</p>
    </motion.div>
);

export default Landing;
