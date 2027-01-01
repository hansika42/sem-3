const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(helmet());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.send('Indian Art Gallery Backend is running!');
});

// Health Check Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Indian Art Gallery API is running' });
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));

app.use('/api/art', require('./routes/artRoutes'));
app.use('/api/artworks', require('./routes/artworkRoutes'));
app.use('/api/references', require('./routes/referenceRoutes'));

// Error Handling
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});