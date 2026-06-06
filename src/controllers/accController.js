const db = require('../config/db');

exports.cekSaldo = (req, res) => {
    const id = req.params.id;
    const { nomor_rekening, saldo } = req.body;

    db.query(
        'SELECT * FROM account WHERE id = ?',
        [id],
        (err, result) => {
            if (err) {
                console.error('Error fetching akun by ID:', err);
                return res.status(500).json({ error: 'Internal Server Error' });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: 'Akun not found' });
            }
            res.json(results[0]);
        }
    );
};

exports.riwayatTransaksi = (req, res) => {
    const id = req.params.id,
    const { saldo } = req.body;

    db.query(
        'SELECT * FROM account WHERE id = ?',
        [id],
        (err, result) => {
            if (err) {
                console.error('Error fetching akun by ID:', err);
                return res.status(500).json({ error: 'Internal Server Error' });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: 'Akun not found' });
            }
            res.json(results[0]);
        }
    );
};


