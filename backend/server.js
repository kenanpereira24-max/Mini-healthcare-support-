require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/register", async (req, res) => {
  try {
    const { name, email, role, message } = req.body;
    let tableName = "";

    if (role === "patient") {
      tableName = "patients";
    } else if (role === "volunteer") {
      tableName = "volunteers";
    } else if (role === "contact") {
      tableName = "contacts";
    } else {
      return res.status(400).json({ error: "Invalid form submission" });
    }

    const query = `INSERT INTO ${tableName} (name, email, message) VALUES ($1, $2, $3) RETURNING *`;
    const newEntry = await pool.query(query, [name, email, message]);

    res.json(newEntry.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
