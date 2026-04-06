import express from 'express';
import multimodalRoutes from './routes/multimodalRoutes.js';
import dbConnectionRoutes from './routes/dbConnectionRoutes.js';

const app = express();
const port = 3000;

app.use(express.json())

app.use('/multimodal', multimodalRoutes);
app.use('/api', dbConnectionRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// app.get('/', (req, res) => {
//   res.status(200).json({ message: 'Hello, World!' });
// });