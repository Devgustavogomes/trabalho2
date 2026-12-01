import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, 'public');
const PORT = Number(process.env.FRONTEND_PORT || process.env.PORT) || 3000;

const app = express();
app.use(express.static(PUBLIC_DIR));

app.listen(PORT, () => {
  console.log(`Frontend server running at http://localhost:${PORT}`);
});
