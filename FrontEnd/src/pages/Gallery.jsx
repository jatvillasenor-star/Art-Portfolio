import { useState, useEffect } from 'react';
import ScrollReveal from '../components/ScrollReveal';

export default function Gallery() {
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetching Artworks from your Node backend
    fetch('http://localhost:5000/api/gallery')
      .then(res => {
        if (!res.ok) throw new Error("Server response error");
        return res.json();
      })
      .then(data => {
        setArtworks(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error loading gallery:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh', color: 'var(--text-muted)' }}>
        Loading curation...
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '6rem' }}>
      
      {/* HEADER */}
      <header style={{ textAlign: 'center', margin: '4rem 0' }}>
        <h1 style={{ fontSize: '3.5rem', margin: '0 0 0.5rem 0', fontWeight: 'normal' }}>The Archives</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', letterSpacing: '1px' }}>A collection of my digital illustrations.</p>
      </header>

      {/* DIGITAL ART GALLERY */}
      <ScrollReveal>
        <div style={{ padding: '0 4rem' }}>
          {artworks.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '4rem 0', border: '1px dashed var(--border-glass)', borderRadius: '12px' }}>
              No art pieces have been published to the gallery yet.
            </div>
          ) : (
            <div className="gallery-grid">
              {artworks.map(art => (
                <div className="art-card" key={art.artworkID}>
                  <div className="art-image-wrapper">
                    <img src={art.imagePath} alt={art.title} loading="lazy" />
                  </div>
                  <div className="art-info">
                    <h3 className="art-title">{art.title}</h3>
                    <p className="art-desc">{art.description || "No description provided."}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </ScrollReveal>

    </div>
  );
}