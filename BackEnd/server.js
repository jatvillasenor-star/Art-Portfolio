const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise'); // Safe Promise Client
const multer = require('multer');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json()); // Essential JSON parser

// 1. DATABASE CONNECTION POOL
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '', 
    database: 'dbartportfolio', // Matches your exact DB schema
});

// 2. MULTER FILE UPLOAD STORAGE CONFIGURATION
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Direct drop into your Frontend's public asset directory
        cb(null, path.join(__dirname, '../FrontEnd/public')); 
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
});
const upload = multer({ storage: storage });

// 3. GET ALL ARTWORKS (Gallery feed)
app.get('/api/gallery', async (req, res) => {
    try {
        // CHANGED 'artwork' to 'tbl_artworks'
        const [rows] = await db.query("SELECT * FROM tbl_artworks ORDER BY dateUploaded DESC");
        return res.json(rows);
    } catch (err) {
        console.error("FETCH ERROR:", err);
        return res.status(500).json({ error: "Database reading failed" });
    }
});

// 4. ADD / UPLOAD NEW ARTWORK
app.post('/api/gallery', upload.single('image'), async (req, res) => {
    try {
        const { title, description } = req.body;
        const imagePath = req.file ? `/${req.file.originalname}` : ''; 
        const dateUploaded = new Date(); 

        // CHANGED 'artwork' to 'tbl_artworks'
        const sql = "INSERT INTO tbl_artworks (title, description, imagePath, dateUploaded) VALUES (?, ?, ?, ?)";
        await db.query(sql, [title, description, imagePath, dateUploaded]);

        return res.json({ success: true, message: "Exhibited successfully!" });
    } catch (err) {
        console.error("UPLOAD ERROR:", err);
        return res.status(500).json({ error: "Upload failed" });
    }
});

// 5. UPDATE EXISTING ARTWORK
app.put('/api/gallery/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, imagePath } = req.body;
        
        // CHANGED 'artwork' to 'tbl_artworks'
        const sql = "UPDATE tbl_artworks SET title = ?, description = ?, imagePath = ? WHERE artworkID = ?";
        await db.query(sql, [title, description, imagePath, id]);

        return res.json({ success: true, message: "Artwork entry updated!" });
    } catch (err) {
        console.error("UPDATE ERROR:", err);
        return res.status(500).json({ error: "Update failed" });
    }
});

// 6. DELETE ARTWORK
app.delete('/api/gallery/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // CHANGED 'artwork' to 'tbl_artworks'
        const sql = "DELETE FROM tbl_artworks WHERE artworkID = ?";
        
        await db.query(sql, [id]);
        return res.json({ success: true, message: "Archived asset removed." });
    } catch (err) {
        console.error("DELETE ERROR:", err);
        return res.status(500).json({ error: "Delete failed" });
    }
});

app.listen(5000, () => console.log("Server running smoothly on port 5000"));