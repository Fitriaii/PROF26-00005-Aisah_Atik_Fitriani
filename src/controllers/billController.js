const db = require('../config/db');

exports.cekBill = (req, res) => {
    const id = req.params.id,
    const { nama_tagihan, jumlah } = req.body;

    db.query(
        'SELECT * FROM billing WHERE id = ?',
        [id],
        (err, result) => {
            if (err) {
                console.error('Error fetching tagihan by ID:', err);
                return res.status(500).json({ error: 'Internal Server Error' });
            }
            if (results.length === 0) {
                return res.status(404).json({ error: 'Tagihan not found' });
            }
            res.json(results[0]);
        }
    );
};

exports.createBill = (req, res) => {
    const { nama_tagihan, jumlah } = req.body;

    db.query('INSERT INTO billing (nama_tagihan, jumlah) VALUES (?, ?)',
        [nama, alamat],
        (err, result) => {
            if (err) {
                console.error('Error creating nasabah:', err);
                return res.status(500).json({ error: 'Internal Server Error' });
            }

            res.json({
                message: 'Billing created successfully'
            });
        }
    );
};

exports.editBill = (req, res) => {
    const id = req.params.id;
    const { nama_tagihan, jumlah } = req.body;

    db.query('UPDATE INTO billing (nama_tagihan, jumlah) VALUES (?, ?) WHERE id = ?',
        [id],
        [nama, alamat],
        (err, result) => {
            if (err) {
                console.error('Error editing nasabah:', err);
                return res.status(500).json({ error: 'Internal Server Error' });
            }

            res.json({
                message: 'Billing edited successfully'
            });
        }
    );
}
