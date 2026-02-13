import express, { Request, Response } from 'express';
import cors from 'cors';
import patientsRoutes from './routes/patients';
import { consoleLogger, fileLogger, log } from './utils/logger';
import { notFound, errorHandler } from './middlewares/errorMiddleware';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendConflict,
  sendServerError
} from './utils/apiResponse';

const app = express();
const port = 3000;

app.use(consoleLogger);
app.use(fileLogger);
app.use(express.json());

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

// Routes
app.use('/patients', patientsRoutes);

app.get('/', (req: Request, res: Response) => {
  return sendSuccess(res, {
    service: 'Bootcamp FullStack API',
    version: '1.0.0',
    endpoints: ['/users', '/patients']
  }, 'API opérationnelle');
});

log.info('Serveur démarré', { port, environment: 'development' });

interface User {
  id: number;
  name: string;
  email: string;
}

let users: User[] = [
  { id: 1, name: 'Alice', email: 'alice@example.com' },
  { id: 2, name: 'Bob', email: 'bob@example.com' },
];

// GET /users
app.get('/users', (req: Request, res: Response) => {
  log.info('GET /users appelé', { count: users.length });
  return sendSuccess(res, users, 'Utilisateurs récupérés');
});

// GET /users/:id
app.get('/users/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const user = users.find(u => u.id === id);

  if (!user) {
    log.error('Utilisateur non trouvé', { id });
    return sendNotFound(res, `Utilisateur ID ${id} non trouvé`);
  }

  log.info('Utilisateur récupéré', { id });
  return sendSuccess(res, user, 'Utilisateur récupéré');
});

// POST /users
app.post('/users', (req: Request, res: Response) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    log.error('Création échouée - champs manquants');
    return sendBadRequest(res, 'Nom et email requis');
  }

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    log.error('Création échouée - email déjà utilisé', { email });
    return sendConflict(res, 'Email déjà utilisé');
  }

  const newUser: User = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);
  log.info('Utilisateur créé', newUser);
  
  return sendCreated(res, newUser, 'Utilisateur créé');
});

// PUT /users/:id
app.put('/users/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const { name, email } = req.body;
  const user = users.find(u => u.id === id);

  if (!user) {
    log.error('Modification échouée - non trouvé', { id });
    return sendNotFound(res, `Utilisateur ID ${id} non trouvé`);
  }

  if (email && email !== user.email) {
    const existingUser = users.find(u => u.email === email && u.id !== id);
    if (existingUser) {
      log.error('Modification échouée - email déjà utilisé', { email });
      return sendConflict(res, 'Email déjà utilisé');
    }
  }

  if (name) user.name = name;
  if (email) user.email = email;

  log.info('Utilisateur modifié', { id });
  return sendSuccess(res, user, 'Utilisateur modifié');
});

// DELETE /users/:id
app.delete('/users/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const userIndex = users.findIndex(u => u.id === id);

  if (userIndex === -1) {
    log.error('Suppression échouée - non trouvé', { id });
    return sendNotFound(res, `Utilisateur ID ${id} non trouvé`);
  }

  users.splice(userIndex, 1);
  log.info('Utilisateur supprimé', { id });

  return sendSuccess(res, null, 'Utilisateur supprimé');
});

// ========== MIDDLEWARES D'ERREURS ==========
// 404 - Routes non trouvées
app.use(notFound);

// Middleware d'erreurs global
app.use(errorHandler);
// ============================================

async function simulateApiCall() {
  log.info('Début simulation API');
  await new Promise(resolve => setTimeout(resolve, 2000));
  log.info('Simulation API terminée');
}

simulateApiCall();

app.listen(port, () => {
  log.info(`Serveur prêt sur http://localhost:${port}`);
});