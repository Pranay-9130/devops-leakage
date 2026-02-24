const express = require('express');
const app = express();
const port = 3000;

// ❌ Hardcoded secret (for demo)
const SECRET_KEY = "AKIAIMORIJODNN7EXAMPLE";

app.get('/', (req, res) => {
    res.send("DevOps Security Scanning Demo");
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
