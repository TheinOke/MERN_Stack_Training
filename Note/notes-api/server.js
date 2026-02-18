require('dotenv').config();
const express = require('express');

const notesRoutes = require('./routes/notes');
const authRoutes = require('./routes/authRoute');
const logger = require('./middleware/logger');
const protect = require('./middleware/authentication');
const globalErrorHandler = require('./middleware/errorhandler');
const cors = require('cors');
const app = express();
app.use(cors({
    origin: process.env.ALLOW_ORIGINS || '*'
}));
app.use(express.json());

app.use(logger);

app.use('/api/auth',authRoutes);


app.use('/api/notes', protect, notesRoutes);

app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=> {
    console.log('Server is running on port ' + PORT);
});