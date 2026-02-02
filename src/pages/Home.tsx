
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Box, Activity, Cpu } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';

const FeatureCard = ({ icon: Icon, title, desc }: { icon: any, title: string, desc: string }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
        <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', width: 'fit-content', borderRadius: '8px' }}>
            <Icon size={24} className="text-gradient" style={{ color: 'var(--accent-primary)' }} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600 }}>{title}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{desc}</p>
    </div>
);

function Background3D() {
    return (
        <Canvas style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1, opacity: 0.6 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#00f2ff" />
            <pointLight position={[-10, -10, -10]} intensity={1} color="#7000ff" />
            <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
                <mesh position={[2, 1, -5]}>
                    <icosahedronGeometry args={[1, 0]} />
                    <meshStandardMaterial color="#3b82f6" wireframe />
                </mesh>
            </Float>
            <Float speed={3} rotationIntensity={2} floatIntensity={1.5}>
                <mesh position={[-3, -1, -4]}>
                    <octahedronGeometry args={[1.5, 0]} />
                    <meshStandardMaterial color="#8b5cf6" wireframe />
                </mesh>
            </Float>
            <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
                <mesh position={[4, -3, -8]}>
                    <torusGeometry args={[1, 0.4, 16, 100]} />
                    <meshStandardMaterial color="#ec4899" wireframe />
                </mesh>
            </Float>
            <Environment preset="city" />
        </Canvas>
    )
}

const Home = () => {
    const [input, setInput] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim()) {
            navigate(`/visualize?concept=${encodeURIComponent(input)}`);
        }
    };

    return (
        <div style={{ position: 'relative', minHeight: 'calc(100vh - 80px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'hidden' }}>
            <Background3D />

            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1, width: '100%' }}>
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <div className="animate-fade-in">
                        <span style={{
                            padding: '0.5rem 1rem', borderRadius: '20px',
                            background: 'rgba(0, 242, 255, 0.1)', border: '1px solid rgba(0, 242, 255, 0.2)',
                            color: 'var(--accent-primary)', fontSize: '0.9rem', fontWeight: 500,
                            display: 'inline-block', marginBottom: '1.5rem'
                        }}>
                            <Sparkles size={14} style={{ display: 'inline', marginRight: '8px' }} />
                            Next-Gen AI Visualization
                        </span>

                        <h1 style={{ fontSize: '4rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
                            Turn Concepts into <br />
                            <span className="text-gradient">Immersive 3D Reality</span>
                        </h1>

                        <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 3rem' }}>
                            Instant interactive 3D models from simple text descriptions. Understand complex structures, scientific phenomena, and more.
                        </p>

                        <form onSubmit={handleSearch} style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder="e.g., 'Human Heart structure', 'DNA helix', 'Solar System'"
                                className="glass-panel"
                                style={{
                                    width: '100%', padding: '1.5rem 2rem', paddingRight: '4rem', fontSize: '1.1rem',
                                    color: 'white', borderRadius: '16px', border: '1px solid var(--glass-border)',
                                    outline: 'none', background: 'rgba(0,0,0,0.4)'
                                }}
                            />
                            <button
                                type="submit"
                                className="btn-primary"
                                style={{
                                    position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)',
                                    padding: 0, width: '48px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}
                            >
                                <ArrowRight color="white" size={24} />
                            </button>
                        </form>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '2rem', marginTop: '4rem' }} className="animate-fade-in">
                    <FeatureCard icon={Box} title="Instant 3D Generation" desc="Generates interactive models in seconds using advanced geometric AI." />
                    <FeatureCard icon={Activity} title="Interactive Learning" desc="Explorable internal structures and labeled components for deeper understanding." />
                    <FeatureCard icon={Cpu} title="Adaptive Complexity" desc="From simple abstract shapes to complex high-fidelity scientific models." />
                </div>
            </div>
        </div>
    );
};

export default Home;
