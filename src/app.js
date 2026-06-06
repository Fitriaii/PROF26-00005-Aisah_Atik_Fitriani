require('dotenv').config();

const express = require('express');
const app = express();
const userRoutes = require('./routes/user');
const accRoutes = require('./routes/account');
const billRoutes = require('./routes/bill');

app.use(express.json());

app.use('/api/users',
    userRoutes
);

app.use('/api/account',
    accRoutes
);

app.use('/api/bill',
    billRoutes
);

app.get('/testBPD', (req, res) => {
    db.query('SELECT NOW() as waktu', (err, result) => {
        if (err) {
            return res.status(500).json({
                status: 'error',
                error: err.message
            });
        }

        res.json({
            status: 'success',
            data: result
        });
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
