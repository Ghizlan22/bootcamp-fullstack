// src/utils/logger.ts

import morgan from 'morgan';
import fs from 'fs';
import path from 'path';

// Créer le dossier logs s'il n'existe pas
const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir);
}

// Format de log structuré (JSON)
morgan.token('body', (req: any) => JSON.stringify(req.body));
morgan.token('timestamp', () => new Date().toISOString());

// Middleware pour les logs console (développement)
export const consoleLogger = morgan(':timestamp :method :url :status :response-time ms - :body', {
  stream: {
    write: (message) => {
      // Nettoyer le message et l'afficher en couleur dans la console
      console.log('\x1b[36m%s\x1b[0m', message.trim()); // Cyan
    }
  }
});

// Middleware pour les logs fichier (production)
const accessLogStream = fs.createWriteStream(
  path.join(logsDir, 'access.log'),
  { flags: 'a' }
);

export const fileLogger = morgan(
  ':timestamp :method :url :status :response-time ms - :body',
  { stream: accessLogStream }
);

// Fonction pour logger manuellement
export const log = {
  info: (message: string, data?: any) => {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level: 'INFO',
      message,
      data: data || null
    };
    console.log('\x1b[32m%s\x1b[0m', JSON.stringify(logEntry, null, 2)); // Vert
    fs.appendFileSync(
      path.join(logsDir, 'app.log'),
      JSON.stringify(logEntry) + '\n'
    );
  },
  error: (message: string, error?: any) => {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level: 'ERROR',
      message,
      error: error?.message || error || null,
      stack: error?.stack || null
    };
    console.log('\x1b[31m%s\x1b[0m', JSON.stringify(logEntry, null, 2)); // Rouge
    fs.appendFileSync(
      path.join(logsDir, 'error.log'),
      JSON.stringify(logEntry) + '\n'
    );
  }
};