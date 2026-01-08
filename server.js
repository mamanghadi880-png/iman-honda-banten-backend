const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
const db = new sqlite3.Database("./leads.db");

db.run(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT,
    whatsapp TEXT,
    domisili TEXT,
    motor TEXT,
    metode TEXT,
    dp TEXT,
    catatan TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// API Submit Lead
app.post("/submit-lead", (req, res) => {
  const { nama, wa, domisili, motor, metode, dp, catatan } = req.body;

  const query = `
    INSERT INTO leads (nama, whatsapp, domisili, motor, metode, dp, catatan)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [nama, wa, domisili, motor, metode, dp, catatan], function (err) {
    if (err) {
      return res.status(500).json({ success: false });
    }

    res.json({
      success: true,
      waUrl: generateWaUrl(nama, domisili, motor, metode, dp)
    });
  });
});

// Generate WhatsApp URL
function generateWaUrl(nama, domisili, motor, metode, dp) {
  const pesan = `
Halo Pak Iman,
Nama saya ${nama} dari ${domisili}.
Saya tertarik motor ${motor}.
Metode: ${metode}
DP: ${dp}
Mohon info promo. Terima kasih.
`;

  return `https://wa.me/6281399615859?text=${encodeURIComponent(pesan)}`;
}

// Start Server
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
