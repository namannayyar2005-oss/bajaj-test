const express = require("express");
const cors = require("cors");
const { processData } = require("./processor");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/bfhl", (req, res) => {
    const data = req.body.data || [];
    const result = processData(data);
    res.json(result);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Successfully running on ${PORT}`);
});