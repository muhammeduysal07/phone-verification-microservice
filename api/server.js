const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mysql = require('mysql2');
const validatePhone = require('./validator');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'phone_verification_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error('Veritabanına bağlanılamadı:', err.code);
    } else {
        console.log('Veritabanına başarıyla bağlandı!');
        connection.release();
    }
});

app.post('/api/phone/validate', (req, res) => {
    const { phone } = req.body;
    const result = validatePhone(phone);
    res.json({ valid: result.isValid, message: result.message });
});

app.post('/api/registration', (req, res) => {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
        return res.status(400).json({ error: "Ad, E-posta ve Telefon alanları zorunludur." });
    }

    const validation = validatePhone(phone);
    if (!validation.isValid) {
        return res.status(400).json({ error: validation.message });
    }

    const sql = "INSERT INTO registrations (name, email, phone) VALUES (?, ?, ?)";
    
    db.query(sql, [name, email, phone], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(422).json({ error: "Bu telefon numarası zaten kayıtlı." });
            }
            console.error(err);
            return res.status(500).json({ error: "Sunucu hatası oluştu." });
        }
        res.status(201).json({ message: "Kayıt başarıyla oluşturuldu.", id: result.insertId });
    });
});

app.get('/api/phone/count', (req, res) => {
    let validCount = 0;
    for (let i = 0; i <= 999999; i++) {
        const numStr = i.toString().padStart(6, '0');
        if (validatePhone(numStr).isValid) {
            validCount++;
        }
    }

    res.json({ 
        totalPossibleValidNumbers: validCount,
        message: "Algoritmaya uygun toplam üretilebilir numara sayısı hesaplandı."
    });
});

app.get('/api/registrations', (req, res) => {

    const sql = "SELECT name, phone, created_at FROM registrations ORDER BY id DESC LIMIT 5";
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Veriler çekilemedi." });
        }
        res.json(results);
    });
});

app.listen(PORT, () => {
    console.log(`Sunucu ${PORT} portunda çalışıyor.`);
});