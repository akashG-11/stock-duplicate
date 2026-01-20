  const express = require('express');
  const cors = require('cors');

  const app = express();
  const PORT = 3000;

  const authRoutes = require('./routes/authRoutes');
  const assetRoutes = require('./routes/assetRoutes');
  const furnitureRoutes = require('./routes/furnitureRoutes');
  const consumableRoutes = require('./routes/consumableRoutes');
  const reportRoutes = require('./routes/reportRoutes');




  // MUST be BEFORE routes
  app.use(cors());
  app.use(express.json());

  // Routes AFTER middleware
  app.use('/api/auth', authRoutes);
  app.use('/api/assets', assetRoutes);
  app.use('/api/furniture', furnitureRoutes);
  app.use('/api/consumables', consumableRoutes);
  app.use('/api/reports', reportRoutes);

  app.get('/', (req, res) => {
    res.send('Lab Stock Management Backend Running');
  });

  // Error handler (FIXED)
  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error' });
  });

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });

