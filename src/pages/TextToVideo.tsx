import { useState } from 'react';
import { Video, Sparkles, Download, Share2, Play } from 'lucide-react';

const TextToVideo = () => {
    const [prompt, setPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [generatedVideo, setGeneratedVideo] = useState<boolean>(false);

    const handleGenerate = () => {
        if (!prompt) return;
        setIsGenerating(true);
        // Simulate generation delay
        setTimeout(() => {
            setGeneratedVideo(true);
            setIsGenerating(false);
        }, 4000);
    };

    return (
        <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>
                    Text to <span className="text-gradient">Video</span>
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
                    Turn text prompts into dynamic videos. High-fidelity motion generation.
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
                                Describe the scene
                            </label>
                            <textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="A drone shot of a misty mountain range at sunrise..."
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
                                    Generating Video...
                                </>
                            ) : (
                                <>
                                    <Sparkles size={20} />
                                    Generate Video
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
                    {generatedVideo ? (
                        <div className="animate-fade-in" style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{
                                position: 'relative',
                                width: '100%',
                                paddingBottom: '56.25%', // 16:9 aspect ratio
                                background: '#000',
                                borderRadius: '8px',
                                overflow: 'hidden'
                            }}>
                                <div style={{
                                    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    background: 'linear-gradient(45deg, #12121a, #2a2a35)'
                                }}>
                                    {/* Mock Video Element */}
                                    <Play size={64} fill="white" style={{ opacity: 0.8 }} />
                                    <span style={{ position: 'absolute', bottom: '1rem', right: '1rem', color: 'white', background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px', fontSize: '12px' }}>00:15</span>
                                </div>
                            </div>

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
                                    Download MP4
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
                                <Video size={32} />
                            </div>
                            <p>Your generated video will play here</p>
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

export default TextToVideo;
