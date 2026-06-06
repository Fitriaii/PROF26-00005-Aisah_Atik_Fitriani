
CREATE TABLE users(
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    pasword VARCHAR(255) NOT NULL
);


INSERT INTO users (nama, email, pasword)
VALUES
('salma', 'salma@gmail.com', 'password'),
('putri', 'putri@gmail.com', '12345678');


CREATE TABLE account(
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    nomor_rekening VARCHAR(255) NOT NULL,
    saldo DECIMAL(10,2) NOT NULL
);

INSERT INTO account (user_id, nomor_rekening, saldo)
VALUES
(1, '1234567890', 500000);

CREATE TABLE billing(
    id INT PRIMARY KEY AUTO_INCREMENT,
    account_id INT NOT NULL,
    nama_tagihan VARCHAR(255) NOT NULL,
    jumlah_tagihan DECIMAL(15,2) NOT NULL
);

CREATE TABLE product(
    id INT PRIMARY KEY AUTO_INCREMENT,
    billing_id INT NOT NULL,
    nama_tagihan VARCHAR(255) NOT NULL,
    harga DECIMAL(10,2) NOT NULL
);

