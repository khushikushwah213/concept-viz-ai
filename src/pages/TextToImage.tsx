import { useState } from 'react';
import { Image as ImageIcon, Sparkles, Download, Share2 } from 'lucide-react';

const TextToImage = () => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);

    const handleGenerate = () => {
        if (!prompt) return;
        setIsGenerating(true);
        // Simulate generation delay
        setTimeout(() => {
            // For demo purposes, we'll use a placeholder image from Unsplash based on keywords if we could, 
            // but here we'll use a static placeholder or a "success" state.
            // Let's use a nice abstract placeholder.
            setGeneratedImage('https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop');
            setIsGenerating(false);
        }, 3000);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Text to <span className="text-gradient">Image</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                    Transform your words into stunning visuals with our advanced AI engine.
                </p>
            </div>

            <div style={{
                display: 'grid', gridTemplateColumns: '1fr', gap: '2rem',
                marginBottom: '2rem'
            }}>
                {/* Input Section */}
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                                Describe your imagination
                            </label>
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="A futuristic city with flying cars at sunset, cyberpunk style..."
                                style={{
                                    width: '100%', height: '120px',
                                    background: 'rgba(0,0,0,0.3)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '8px',
                                    padding: '1rem',
                                    color: 'white',
                                    fontFamily: 'inherit',
                                    fontSize: '1rem',
                                    resize: 'none',
                                    outline: 'none'
                                }}
                            />
                        </div>

                        <button
                            className="btn-primary"
                            onClick={handleGenerate}
                            disabled={isGenerating}
                            style={{
                                opacity: isGenerating || !prompt ? 0.7 : 1,
                                cursor: (isGenerating || !prompt) ? 'not-allowed' : 'pointer',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                            }}
                        >
                            {isGenerating ? (
                                <>
                                    <div className="spinner" style={{
                                        width: '20px', height: '20px',
                                        border: '2px solid rgba(255,255,255,0.3)',
                                        borderTop: '2px solid white',
                                        borderRadius: '50%',
                                        animation: 'spin 1s linear infinite'
                                    }}></div>
                                    Generating...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} />
                                    Generate Image
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* Result Section */}
                <div className="glass-panel" style={{
                    padding: '2rem',
                    minHeight: '400px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {generatedImage ? (
                        <div className="animate-fade-in" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <img
                                src={generatedImage}
                                alt="Generated result"
                                style={{
                                    width: '100%', height: 'auto', maxHeight: '500px',
                                    objectFit: 'cover', borderRadius: '8px',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
                                }}
                            />
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1rem' }}>
                                <button style={{
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    padding: '0.75rem 1.5rem',
                                    background: 'var(--bg-tertiary)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '8px',
                                    color: 'white',
                                    cursor: 'pointer'
                                }}>
                                    <Download size={18} />
                                    Download
                                </button>
                                <button style={{
                                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                                    padding: '0.75rem 1.5rem',
                                    background: 'var(--bg-tertiary)',
                                    border: '1px solid var(--glass-border)',
                                    borderRadius: '8px',
                                    color: 'white',
                                    cursor: 'pointer'
                                }}>
                                    <Share2 size={18} />
                                    Share
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                            <div style={{
                                background: 'var(--bg-tertiary)',
                                width: '80px', height: '80px',
                                borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                margin: '0 auto 1.5rem auto'
                            }}>
                                <ImageIcon size={32} />
                            </div>
                            <p>Your imagination will appear here</p>
                        </div>
                    )}
                </div>
            </div>
            <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
};

export default TextToImage;
