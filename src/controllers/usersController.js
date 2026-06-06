const db = require('../config/db');

// var hash = require('pbkdf2-password');
// var jwt = require('jsonwebtoken');
var session = require('express-session');

exports.view = (req, res) => {
    const query = 'SELECT * FROM users';
    db.query((err, result) => {
        if (err) {
            console.error('Error fetching user:', err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
        res.json(results);
    })
};

exports.register = async (req, res) => {
    const { nama, email, pasword } = req.body;

    try {
        const hashedPassword = await hash.hash(pasword, 10);

        const newUser = {
            nama,
            email,
            pasword: hashedPassword
        };
    } catch (error) {
        console.error('Error registering user: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.login = async (req, res) => {
    const { email, pasword } = req.body;
    try {
        const user = await users.findone({ where: { email } });

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
    } catch {
        console.error('Error logging in: ', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};
