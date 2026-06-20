import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../index.css'; // Inherits global canvas styles automatically

export default function Dashboard() {
  const navigate = useNavigate();
  const [artworks, setArtworks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  
  // Management Inputs state
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', description: '', imagePath: '' });

  const fetchArtworks = () => {
    fetch('http://localhost:5000/api/gallery')
      .then(res => res.json())
      .then(data => {
        // Log the exact response so we can see what the backend is sending
        console.log("Backend response:", data); 
        
        // Only update the state if the data is an actual array
        if (Array.isArray(data)) {
          setArtworks(data);
        } else {
          console.error("Expected an array of artworks, but received:", data);
          setArtworks([]); // Sets an empty array so .map() doesn't crash
        }
      })
      .catch(err => console.error("Admin pull error:", err));
  };

  useEffect(() => {
    fetchArtworks();
  }, []);

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (!newTitle || !selectedFile) return alert("Title and Image file are required!");

    const formData = new FormData();
    formData.append('title', newTitle);
    formData.append('description', newDescription);
    formData.append('image', selectedFile);

    fetch('http://localhost:5000/api/gallery', {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(() => {
        setNewTitle('');
        setNewDescription('');
        setSelectedFile(null);
        e.target.reset();
        fetchArtworks();
      })
      .catch(err => console.error("Upload process failed:", err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this piece permanently?")) {
      fetch(`http://localhost:5000/api/gallery/${id}`, { method: 'DELETE' })
        .then(res => res.json())
        .then(() => fetchArtworks())
        .catch(err => console.error("Delete call failed:", err));
    }
  };

  const startEdit = (art) => {
    setEditingId(art.artworkID);
    setEditForm({ title: art.title, description: art.description || '', imagePath: art.imagePath });
  };

  const handleSaveEdit = (id) => {
    fetch(`http://localhost:5000/api/gallery/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm)
    })
      .then(res => res.json())
      .then(() => {
        setEditingId(null);
        fetchArtworks();
      })
      .catch(err => console.error("Update payload error:", err));
  };

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    navigate('/login');
  };

  return (
    <div style={{ padding: '6rem 4rem', color: '#fff', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 'normal', margin: 0 }}>Curator Dashboard</h1>
        <button onClick={handleLogout} style={{ background: 'transparent', color: '#ff4444', border: '1px solid #ff4444', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>

      {/* CREATION BOX */}
      <form onSubmit={handleUploadSubmit} style={{ background: '#111', border: '1px solid #222', borderRadius: '8px', padding: '2rem', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 'normal', marginTop: 0, marginBottom: '1.5rem' }}>Upload New Masterpiece</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input type="text" placeholder="Title" value={newTitle} onChange={e => setNewTitle(e.target.value)} style={{ background: '#000', color: '#fff', border: '1px solid #333', padding: '0.75rem', borderRadius: '4px' }} />
          <textarea placeholder="Description" value={newDescription} onChange={e => setNewDescription(e.target.value)} style={{ background: '#000', color: '#fff', border: '1px solid #333', padding: '0.75rem', borderRadius: '4px', minHeight: '80px' }} />
          <div style={{ background: '#000', border: '1px dashed #333', padding: '1rem', borderRadius: '4px', textAlign: 'center' }}>
            <input type="file" accept="image/*" onChange={e => setSelectedFile(e.target.files[0])} />
          </div>
          <button type="submit" style={{ background: '#fff', color: '#000', padding: '0.75rem', borderRadius: '4px', border: 'none', cursor: 'pointer', fontWeight: 'bold', alignSelf: 'flex-start' }}>Upload</button>
        </div>
      </form>

      {/* ITEM LIST */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {artworks.map(art => (
          <div key={art.artworkID} style={{ background: '#111', border: '1px solid #222', borderRadius: '8px', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {editingId === art.artworkID ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', width: '70%' }}>
                <input type="text" value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} style={{ background: '#000', color: '#fff', border: '1px solid #333', padding: '0.5rem', borderRadius: '4px' }} />
                <input type="text" value={editForm.imagePath} onChange={e => setEditForm({...editForm, imagePath: e.target.value})} style={{ background: '#000', color: '#fff', border: '1px solid #333', padding: '0.5rem', borderRadius: '4px' }} />
                <textarea value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} style={{ background: '#000', color: '#fff', border: '1px solid #333', padding: '0.5rem', borderRadius: '4px' }} />
              </div>
            ) : (
              <div>
                <h3 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem 0', fontWeight: 'normal' }}>{art.title}</h3>
                <p style={{ color: '#888', fontSize: '0.9rem', margin: 0 }}><code>{art.imagePath}</code></p>
              </div>
            )}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {editingId === art.artworkID ? (
                <>
                  <button onClick={() => handleSaveEdit(art.artworkID)} style={{ background: '#4caf50', color: '#fff', padding: '0.6rem 1.2rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Save</button>
                  <button onClick={() => setEditingId(null)} style={{ background: 'transparent', color: '#aaa', padding: '0.6rem 1.2rem', border: '1px solid #444', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => startEdit(art)} style={{ background: 'transparent', color: '#fff', padding: '0.6rem 1.2rem', border: '1px solid #444', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                  <button onClick={() => handleDelete(art.artworkID)} style={{ background: '#d32f2f', color: '#fff', padding: '0.6rem 1.2rem', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}