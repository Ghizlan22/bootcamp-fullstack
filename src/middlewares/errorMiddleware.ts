// src/middlewares/errorMiddleware.ts

import { Request, Response, NextFunction } from 'express';
import { log } from '../utils/logger';
import { sendServerError, sendNotFound } from '../utils/apiResponse';

// 1. Middleware pour les routes non trouvées (404)
export const notFound = (req: Request, res: Response, next: NextFunction) => {
  return sendNotFound(res, `Route ${req.method} ${req.originalUrl} non trouvée`);
};

// 2. Middleware de gestion d'erreurs global (4 paramètres = middleware d'erreur)
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Valeurs par défaut
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Erreur interne du serveur';

  // Log de l'erreur
  log.error(`Erreur: ${message}`, {
    statusCode,
    stack: err.stack,
    path: req.originalUrl,
    method: req.method
  });

  // Réponse client
  return sendServerError(res, message);
};