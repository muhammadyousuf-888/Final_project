const express = require("express");
const mysql = require("mysql2");
const app = express();
app.use(express.json());
app.use(express.static("PROJECT")); // Ye 'public' folder ki files ko serve karega

const db = mysql.createConnection({
    host: "localhost",
    user: "root",          // agar password ho to yahan likho
    password: "",          // XAMPP default empty hota hai
    database: "bankdb"
});

db.connect(err => {
    if (err) {
        console.log("DB error", err);
    } else {
        console.log("MySQL Connected");
    }
});
app.post("/save", (req, res) => {
    const data = req.body;

    const query = `
        INSERT INTO accounts (name, bankName, accountNo, atmNo, cvcNo)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        query,
        [data.name, data.bankName, data.accountNo, data.atmNo, data.cvcNo],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: "Error saving data" });
            }
            res.json({ message: "Data saved in MySQL database" });
        }
    );
});

app.get("/account/:accountNo", (req, res) => {
    const accountNo = req.params.accountNo;

    const query = "SELECT * FROM accounts WHERE accountNo = ?";

    db.query(query, [accountNo], (err, rows) => {
        if (err) {
            return res.status(500).json({ message: "Server error" });
        }

        if (rows.length === 0) {
            return res.status(404).json({ message: "Account not found" });
        }

        res.json(rows[0]);
    });
});


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
