import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Calculate rainwater harvest potential
app.post('/api/calculate', (req, res) => {
  const { roofArea, rainfall, efficiency = 0.8 } = req.body;
  
  if (!roofArea || !rainfall) {
    return res.status(400).json({ error: 'Roof area and rainfall are required' });
  }
  
  const harvestVolume = roofArea * rainfall * efficiency * 0.001; // Convert to cubic meters
  
  res.json({
    roofArea,
    rainfall,
    efficiency,
    harvestVolume: Math.round(harvestVolume * 100) / 100,
    unit: 'cubic meters'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
