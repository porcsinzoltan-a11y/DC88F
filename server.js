const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json()); // Ez kell, hogy megértsük a bejövő JSON adatokat!

const ADAT_FILE = path.join(__dirname, 'kutyusok.json');

// --- 1. GET: Adatok lekérése ---
app.get('/api/kutyusok', (req, res) => {
    fs.readFile(ADAT_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Hiba az olvasáskor" });
        }
        res.json(JSON.parse(data));
    });
});

// --- 2. POST: Új adat mentése ---
app.post('/api/kutyusok', (req, res) => {
    // 1. Beolvassuk a jelenlegi listát
    fs.readFile(ADAT_FILE, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: "Hiba az olvasáskor" });
        }

        const kutyusok = JSON.parse(data);

        // 2. Összeállítjuk az új kutyust a kapott adatokból (req.body)
        const ujKutyus = {
            id: kutyusok.length + 1, // Egyszerű ID generálás
            nev: req.body.nev,
            fajta: req.body.fajta,
            kor: Number(req.body.kor) // Biztos ami biztos, számmá alakítjuk
        };

        // 3. Hozzáadjuk a listához
        kutyusok.push(ujKutyus);

        // 4. Visszaírjuk a fájlba az egészet
        fs.writeFile(ADAT_FILE, JSON.stringify(kutyusok, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ error: "Hiba a mentéskor" });
            }
            // 5. Válaszolunk a kliensnek, hogy sikerült
            res.json({ message: "Sikeres mentés!", ujKutyus: ujKutyus });
        });
    });
});

// Szerver indítása
app.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
});