import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
  return (
    <div style={{ color: 'var(--text-main)',backgroundImage: 'linear-gradient(rgba(10, 10, 12, 0.85), rgba(10, 10, 12, 0.85)), url("/full_piece.png")', 
        backgroundSize: 'cover', 
        width: '100vw',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Keeps image steady while text scrolls over it
        minHeight: '100vh'}}>
      
      {/* SECTION 1: HERO (MAIN LANDING) */}
      <ScrollReveal>
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '85vh', textAlign: 'center', padding: '0 2rem' }}>
        <h1 style={{ fontSize: '5rem', margin: '0 0 1.5rem 0', fontWeight: 'normal', letterSpacing: '-1px' }}>
          Hi, I'm <span style={{ color: 'var(--accent)', fontStyle: 'italic' }}>UBE</span>.
        </h1>
        <br></br>
        <p style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.2rem', lineHeight: '1.6', margin: '0 0 2.5rem 0', fontWeight: '300' }}>
          Information Technology Student with specialization on Web and App Development. Digital illustrator and artist as a hobby. This is the result of both.
        </p>
        <Link to="/gallery" style={{ background: 'transparent', border: '1px solid var(--text-main)', color: 'var(--text-main)', padding: '0.8rem 2.2rem', textDecoration: 'none', borderRadius: '4px', fontSize: '0.9rem', letterSpacing: '1px', transition: 'all 0.3s ease' }}
              onMouseEnter={(e) => { e.target.style.background = 'var(--text-main)'; e.target.style.color = 'var(--bg-dark)'; }}
              onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--text-main)'; }}>
          ENTER THE GALLERY
        </Link>
      </div>
      </ScrollReveal>

      {/* SECTION 2: PHILOSOPHY (SCROLL REVEAL 1) */}
      <ScrollReveal>
        <div style={{ padding: '6rem 4rem', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--border-glass)', borderBottom: '1px solid var(--border-glass)' }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 'normal', marginBottom: '1.5rem' }}>More about Me</h2>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', fontSize: '1.05rem' }}>
                I like creating cute artworks of original characters or fanart of different favorite interests. I focus on color dodge and lightning as well as rendering.
              </p>
            </div>
            <div style={{ borderLeft: '2px solid var(--accent)', paddingLeft: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '0.5rem' }}>IT SKILLS</h3>
              <p style={{ color: 'var(--text-main)', marginBottom: '1.5rem', fontWeight: '300' }}>Back-End Web Developer / Front-End Web Developer / React / Java</p>
              
              <h3 style={{ fontSize: '1.2rem', letterSpacing: '2px', color: 'var(--accent)', marginBottom: '0.5rem' }}>CREATIVE SKILLS</h3>
              <p style={{ color: 'var(--text-main)', fontWeight: '300', margin: 0 }}>IbisPaint / Animatic / Photoshop / Video Editing / Graphic Design</p>
            </div>
          </div>
        </div>
      </ScrollReveal>

     {/* SECTION 3: RECENT SPOTLIGHT (SCROLL REVEAL 2) */}
      <ScrollReveal>
        <div style={{ padding: '8rem 4rem', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.8rem', fontWeight: 'normal', marginBottom: '0.5rem' }}>Featured Focus</h2>
            <p style={{ color: 'var(--text-muted)' }}>My current favorite piece.</p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', lgDirection: 'row', background: 'var(--panel-glass)', border: '1px solid var(--border-glass)', borderRadius: '12px', overflow: 'hidden' }}>
            
            {/* VIDEO CONTAINER */}
            <div style={{ flex: 1, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', minHeight: '350px' }}>
              <video 
                controls 
                preload="metadata"
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              >
                <source src="/POST2-Video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* SPOTLIGHT DETAILS */}
            <div style={{ padding: '3rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--accent)', letterSpacing: '2px', fontWeight: 'bold', marginBottom: '1rem' }}>PROJECT SPOTLIGHT</span>
              <h3 style={{ fontSize: '2rem', margin: '0 0 1rem 0', fontWeight: 'normal' }}>My SMD Animatic Video</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem' }}>
                I made this animatic in 2 days. This video talks about Cancel Culture and its nonsensical cycle. The song used is 'PINAKANAKAKAPAGNGITNGITNGITNGITANGPAGSISINUNGASINUNGALINGAN' by dasu.
              </p>
              <Link to="/gallery" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '0.95rem', letterSpacing: '1px' }}>
                View full compilation →
              </Link>
            </div>

          </div>
        </div>
      </ScrollReveal>

      {/* SECTION 4: MY WORKSTATION / CREATIVE METHOD (SCROLL REVEAL 3) */}
      <ScrollReveal>
        <div style={{ padding: '6rem 4rem', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid var(--border-glass)', textAlign: 'center' }}>
          <div style={{ maxWidth: '700px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 'normal', marginBottom: '1.5rem' }}>Dynamic Archives</h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: '1.7', marginBottom: '3rem' }}>
              This domain functions directly as a direct connection to my active workstation. Every single update made in my secure back office populates this interface immediately, serving as an evolving, living time-capsule of my craft.
            </p>
          </div>
        </div>
      </ScrollReveal>

    </div>
  );
}