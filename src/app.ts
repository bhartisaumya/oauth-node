import express from 'express';
import dotenv from 'dotenv';

import { getGoogleURL } from './getGoogleURL';



const app = express();
dotenv.config();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/auth/google', (req, res) => {
  res.redirect(getGoogleURL());
});


app.get('/api/sessions/oauth/google', (req, res) => {
  const code = req.query.code as string;
  console.log("Authorization Code:", code);
  res.send(`Authorization Code: ${code}`);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});

