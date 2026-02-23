import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const expressPath = path.join(__dirname, 'node_modules', 'mongo-express', 'app.js');

// We starten ZONDER database-login, dat is voor lokaal gebruik prima
const child = spawn('node', [expressPath, '-a'], {
  cwd: path.join(__dirname, 'node_modules', 'mongo-express'),
  stdio: 'inherit',
  env: { 
    ...process.env, 
    VCAP_APP_PORT: 8081,
    ME_CONFIG_MONGODB_ENABLE_ADMIN: "true",
    ME_CONFIG_MONGODB_URL: "mongodb://127.0.0.1:27017/" 
  }
});