import { useMemo, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Text, Image as DreiImage, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { ArrowLeft, Info, Mic, Layers, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

// --- 3D Models / Representations ---

function DNAHelix() {
    return (
        <group rotation={[0, 0, Math.PI / 6]}>
            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                {/* Strand 1 */}
                {Array.from({ length: 40 }).map((_, i) => (
                    <mesh key={`s1-${i}`} position={[Math.sin(i * 0.4) * 1.5, (i * 0.3) - 6, Math.cos(i * 0.4) * 1.5]}>
                        <sphereGeometry args={[0.25, 16, 16]} />
                        <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={0.8} />
                    </mesh>
                ))}
                {/* Strand 2 */}
                {Array.from({ length: 40 }).map((_, i) => (
                    <mesh key={`s2-${i}`} position={[Math.sin(i * 0.4 + Math.PI) * 1.5, (i * 0.3) - 6, Math.cos(i * 0.4 + Math.PI) * 1.5]}>
                        <sphereGeometry args={[0.25, 16, 16]} />
                        <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.8} />
                    </mesh>
                ))}
                {/* Connectors */}
                {Array.from({ length: 40 }).map((_, i) => (
                    <mesh key={`c-${i}`} position={[0, (i * 0.3) - 6, 0]} rotation={[0, i * 0.4, 0]}>
                        <cylinderGeometry args={[0.05, 0.05, 3, 8]} />
                        <meshStandardMaterial color="white" transparent opacity={0.2} />
                    </mesh>
                ))}
            </Float>
        </group>
    )
}

function HeartShape() {
    const meshRef = useRef<THREE.Group>(null);
    useFrame(({ clock }) => {
        if (meshRef.current) {
            const s = 1 + Math.sin(clock.getElapsedTime() * 4) * 0.05;
            meshRef.current.scale.set(s, s, s);
        }
    })
    return (
        <group ref={meshRef}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                {/* Simplified low-poly heart using combined shapes */}
                <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
                    <boxGeometry args={[2, 2, 2]} />
                    <meshStandardMaterial color="#ef4444" roughness={0.2} metalness={0.5} />
                </mesh>
                <mesh position={[-1, 1, 0]}>
                    <sphereGeometry args={[1.4, 32, 32]} />
                    <meshStandardMaterial color="#ef4444" roughness={0.2} metalness={0.5} />
                </mesh>
                <mesh position={[1, 1, 0]}>
                    <sphereGeometry args={[1.4, 32, 32]} />
                    <meshStandardMaterial color="#ef4444" roughness={0.2} metalness={0.5} />
                </mesh>
            </Float>
        </group>
    )
}

function SolarSystem() {
    const earthRef = useRef<THREE.Group>(null);
    const marsRef = useRef<THREE.Group>(null);
    useFrame(({ clock }) => {
        if (earthRef.current) earthRef.current.rotation.y = clock.getElapsedTime() * 0.5;
        if (marsRef.current) marsRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    });

    return (
        <group rotation={[0.2, 0, 0]}>
            {/* Sun */}
            <mesh>
                <sphereGeometry args={[2.5, 32, 32]} />
                <meshStandardMaterial color="#fbbf24" emissive="#fb923c" emissiveIntensity={2} />
                <pointLight intensity={2} distance={20} color="#fbbf24" />
            </mesh>

            {/* Orbits */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[6, 0.02, 16, 100]} />
                <meshBasicMaterial color="#ffffff" opacity={0.1} transparent />
            </mesh>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[9, 0.02, 16, 100]} />
                <meshBasicMaterial color="#ffffff" opacity={0.1} transparent />
            </mesh>

            {/* Earth Group */}
            <group ref={earthRef}>
                <mesh position={[6, 0, 0]}>
                    <sphereGeometry args={[0.8, 32, 32]} />
                    <meshStandardMaterial color="#3b82f6" />
                </mesh>
            </group>
            {/* Mars Group */}
            <group ref={marsRef}>
                <mesh position={[9, 0, 0]}>
                    <sphereGeometry args={[0.6, 32, 32]} />
                    <meshStandardMaterial color="#ef4444" />
                </mesh>
            </group>
        </group>
    )
}

// Generates a 2D image from AI and displays it as a holographic plate
function UniversalConcept({ concept }: { concept: string }) {
    // Escaping concept for URL to prevent issues
    const safeConcept = encodeURIComponent(concept);
    // Using pollinations.ai for demo purposes (free, no key required)
    const imageUrl = `https://image.pollinations.ai/prompt/detailed%203d%20render%20of%20${safeConcept}%20isolated%20on%20black%20background%20high%20quality?width=1024&height=1024&nologo=true`;

    return (
        <group>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                {/* Holographic Frame */}
                <group>
                    <DreiImage url={imageUrl} transparent scale={[6, 6]} opacity={0.9} radius={0.1} />

                    {/* Glow effect closely behind image */}
                    <mesh position={[0, 0, -0.1]}>
                        <planeGeometry args={[6.2, 6.2]} />
                        <meshBasicMaterial color="#00f2ff" transparent opacity={0.2} side={THREE.DoubleSide} />
                    </mesh>
                </group>

                {/* Decorative Tech Rings */}
                <mesh rotation={[0, 0, 0]}>
                    <torusGeometry args={[3.8, 0.02, 16, 100]} />
                    <meshBasicMaterial color="#00f2ff" transparent opacity={0.4} />
                </mesh>
                <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
                    <torusGeometry args={[4.2, 0.01, 16, 100]} />
                    <meshBasicMaterial color="#7000ff" transparent opacity={0.3} />
                </mesh>
            </Float>

            <Sparkles count={50} scale={8} size={4} speed={0.4} opacity={0.5} color="#00f2ff" />

            <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
                <Text fontSize={0.3} position={[0, -4, 0]} color="#94a3b8" anchorX="center" anchorY="middle">
                    AI GENERATED VISUALIZATION
                </Text>
            </Float>
        </group>
    )
}

const Visualize = () => {
    const [searchParams] = useSearchParams();
    const concept = searchParams.get('concept') || 'Unknown';
    const conceptLower = concept.toLowerCase();

    // Determine if we have a hand-built 3D model or need to generate one
    const { ModelComponent, isGenerated } = useMemo(() => {
        if (conceptLower.includes('dna')) return { ModelComponent: DNAHelix, isGenerated: false };
        if (conceptLower.includes('heart')) return { ModelComponent: HeartShape, isGenerated: false };
        if (conceptLower.includes('solar') || conceptLower.includes('planet')) return { ModelComponent: SolarSystem, isGenerated: false };
        return { ModelComponent: () => <UniversalConcept concept={concept} />, isGenerated: true };
    }, [conceptLower, concept]);

    const explanation = useMemo(() => {
        if (conceptLower.includes('dna')) return "Deoxyribonucleic acid (DNA) is a molecule that carries genetic instructions. The double helix structure allows for stable information storage.";
        if (conceptLower.includes('heart')) return "The human heart is a muscular organ that pumps blood through the circulatory system. It beats rhythmically to supply oxygen to the body.";
        if (conceptLower.includes('solar')) return "The Solar System is a gravitationally bound system of the Sun and the objects that orbit it, primarily the eight planets.";
        return `AI-Generated Representation of "${concept}". This visualization is synthesizing a visual interpretation of the concept based on global knowledge patterns.`;
    }, [conceptLower, concept]);

    return (
        <div style={{ height: 'calc(100vh - 80px)', width: '100%', position: 'relative', overflow: 'hidden' }}>
            <Canvas camera={{ position: [0, 0, 14], fov: 45 }}>
                <color attach="background" args={['#050507']} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
                <ambientLight intensity={0.4} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />
                <OrbitControls autoRotate autoRotateSpeed={0.5} enableZoom={true} />

                <ModelComponent />

            </Canvas>

            {/* UI Overlay */}
            <div style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 10 }}>
                <Link to="/" className="glass-panel" style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '10px 20px', borderRadius: '30px',
                    color: 'white', fontSize: '0.9rem', textDecoration: 'none', transition: 'background 0.2s'
                }}>
                    <ArrowLeft size={16} /> Back to Search
                </Link>
            </div>

            <div className="glass-panel" style={{
                position: 'absolute', right: '0', top: '0', bottom: '0',
                width: '400px', borderRight: 0, borderTop: 0, borderBottom: 0, borderRadius: 0,
                padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem',
                transform: 'translateX(0)', animation: 'slideIn 0.5s ease-out'
            }}>
                <div>
                    <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', lineHeight: 1.1, wordBreak: 'break-word' }}>{concept}</h2>
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                        <span style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.1)', padding: '4px 8px', borderRadius: '4px', color: '#94a3b8' }}>
                            {isGenerated ? 'GENERATED' : 'INTERACTIVE 3D'}
                        </span>
                        <span style={{ fontSize: '0.7rem', background: 'rgba(0, 242, 255,0.1)', padding: '4px 8px', borderRadius: '4px', color: 'var(--accent-primary)' }}>
                            {isGenerated ? 'VISUALIZATION' : 'SIMULATION'}
                        </span>
                    </div>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', paddingRight: '10px' }}>
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600 }}>
                        <Info size={18} className="text-gradient" /> Analysis
                    </h3>
                    <p style={{ lineHeight: 1.6, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{explanation}</p>

                    <div style={{ marginTop: '2rem' }}>
                        <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Features</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            {!isGenerated ? (
                                <>
                                    <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between' }}>
                                        <span>Internal Structure</span>
                                        <span style={{ color: 'var(--accent-primary)' }}>Available</span>
                                    </div>
                                    <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between' }}>
                                        <span>Animation</span>
                                        <span style={{ color: 'var(--accent-primary)' }}>Active</span>
                                    </div>
                                </>
                            ) : (
                                <div style={{ padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between' }}>
                                    <span>Visual Synthesis</span>
                                    <span style={{ color: 'var(--accent-primary)' }}>Generated</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <button className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', borderRadius: '12px', transition: 'background 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'} onMouseOut={(e) => e.currentTarget.style.background = 'var(--glass-bg)'}>
                        <Mic size={20} color="var(--accent-secondary)" />
                        <span style={{ fontSize: '0.8rem' }}>Audio Guide</span>
                    </button>
                    <button className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', borderRadius: '12px', transition: 'background 0.2s' }} onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'} onMouseOut={(e) => e.currentTarget.style.background = 'var(--glass-bg)'}>
                        {isGenerated ? <ImageIcon size={20} color="var(--accent-primary)" /> : <Layers size={20} color="var(--accent-primary)" />}
                        <span style={{ fontSize: '0.8rem' }}>{isGenerated ? 'Save Image' : 'Exploded View'}</span>
                    </button>
                </div>
            </div>

            <style>{`
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
        </div>
    );
};


export default Visualize;
