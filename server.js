const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('.')); // Untuk melayani file index.html

// Endpoint untuk menerima data lokasi dari HP
app.post('/simpan-lokasi', (req, require) => {
    const { lat, lon, waktu } = req.body;
    
    // Di sini Anda bisa melihat lokasi yang tertera
    console.log(`[LOKASI BARU TERDETEKSI]`);
    console.log(`Waktu: ${waktu}`);
    console.log(`Latitude: ${lat}`);
    console.log(`Longitude: ${lon}`);
    console.log(`Link Google Maps: https://google.com{lat},${lon}`);
    
    res.json({ status: 'success', message: 'Data diterima' });
});

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});
