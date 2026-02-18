const express = require("express");
const app = express();
const PORT = 8080;
const mariadb = require("mariadb");
const db = require("./db/db");
const cors = require("cors");

app.use(express.json());
app.use(cors());

app.use(
    cors({
        origin: "http://localhost:4200",
    }),
);

app.listen(PORT, () => {
    console.log(`API is running on http://localhost:${PORT}`);
});

app.get("/bible_verses", async (req, res) => {
    try {
        const sql = "SELECT * FROM bible_verses";
        const result = await db.pool.query(sql);

        res.status(200).json(result);
    } catch (err) {
        console.error(`Error on GET /bible_verses: ${err}`);
        res.status(500).json({ error: "Failed to fetch bible verses" });
    }
});

app.post("/bible_verses/create", async (req, res) => {
    const { verse, version, content } = req.body;

    try {
        const sql =
            "INSERT INTO bible_verses(verse, version, content) values (?,?,?)";
        const result = await db.pool.query(sql, [verse, version, content]);

        res.status(201).json({
            message: `Bible Verse created successfully on ID: ${result.insertId}`,
        });
    } catch (err) {
        console.error(`Error on POST /bible_verses: ${err}`);
        res.status(500).json({ error: "Failed to create bible verse" });
    }
});
