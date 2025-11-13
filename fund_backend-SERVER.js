const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const funds = [
  { id: 1, name: "Global Equity Fund(GEF)", currency: "USD", nav: 156.78, description: "Global equity investments" },
  { id: 2, name: "Bond Income Fund(BIF)", currency: "EUR", nav: 45.23, description: "Fixed income securities" },
  { id: 3, name: "Tech Growth Fund(TGF)", currency: "USD", nav: 234.56, description: "Technology sector focus" },
  { id: 4, name: "Emerging Markets(EM)", currency: "GBP", nav: 89.45, description: "Emerging market opportunities" },
  { id: 5, name: "Sustainable Fund(SF)", currency: "USD", nav: 123.67, description: "ESG focused investments" }
];

// NOW im using try/catch to handle the errors
app.get('/api/funds', (req, res) => {
  try {
    res.json(funds);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch funds" });
  }
});

// GET  --- TO REeturn single fund details
app.get('/api/funds/:id', (req, res) => {
  try {
    const fundId = parseInt(req.params.id);
    const fund = funds.find(f => f.id === fundId);
    
    if (!fund) {
      return res.status(404).json({ error: "Fund not found" });
    }
    
    res.json(fund);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch/read/scan the fund" });
  }
});


app.get('/', (req, res) => {
  res.json({ message: "Fund's API is running" });
});

app.listen(PORT, () => {
  console.log(` The backend is running on http://localhost:${PORT}`);
});


