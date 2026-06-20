import React from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function AboutPage() {
  return (
    <div style={{ padding: '6rem 4rem', maxWidth: '1200px', margin: '0 auto', color: 'var(--text-main)' }}>
      
      <ScrollReveal>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h1 style={{ fontSize: '3.5rem', fontWeight: 'normal', margin: '0 0 1rem 0', letterSpacing: '-1px' }}>Info & Capabilities</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', letterSpacing: '1px' }}>Implementing creativity through a screen.</p>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', marginBottom: '6rem' }}>
          
          {/* Bio Section */}
          <div style={{ background: 'var(--panel-glass)', padding: '3rem', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
            <h2 style={{ fontSize: '1.8rem', color: 'var(--accent)', marginBottom: '1.5rem', fontWeight: 'normal' }}>The Developer & Artist</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem', marginBottom: '1.5rem' }}>
              I am an Information Technology student specializing in Web and App Development, with a profound passion for digital illustration and animation as a hobby that I still pursue. 
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem' }}>
              This portfolio is the direct result of combining both disciplines.
              By being both a developer and a creative, I am able to approach and UI/UX design with the view of an artist while also approaching it with the logic of a developer.
            </p>
          </div>

          {/* Toolkit Section */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', fontWeight: 'normal', letterSpacing: '1px' }}>Current Toolkit</h2>
            
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '0.9rem', color: 'var(--accent)', letterSpacing: '2px', marginBottom: '1rem' }}>DEVELOPMENT</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {['React.js', 'Node.js', 'MySQL', 'Vite', 'HTML/CSS'].map(tech => (
                  <span key={tech} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.9rem', border: '1px solid var(--border-glass)' }}>{tech}</span>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '0.9rem', color: 'var(--accent)', letterSpacing: '2px', marginBottom: '1rem' }}>DESIGN & ART</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                {['Adobe Photoshop', 'IbisPaint', 'Capcut', 'Figma', 'Canva'].map(tool => (
                  <span key={tool} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', fontSize: '0.9rem', border: '1px solid var(--border-glass)' }}>{tool}</span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--panel-glass)', borderRadius: '12px', border: '1px solid var(--border-glass)' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 'normal' }}>Let's Build Something.</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Currently open for freelance commissions and development projects.</p>
          <a href="mailto:jatvillasenor@gmail.com" style={{ display: 'inline-block', background: 'var(--text-main)', color: 'var(--bg-dark)', padding: '1rem 3rem', textDecoration: 'none', borderRadius: '4px', fontWeight: '600', letterSpacing: '1px', transition: 'all 0.3s ease' }}>
            GET IN TOUCH
          </a>
        </div>
      </ScrollReveal>

    </div>
  );
}