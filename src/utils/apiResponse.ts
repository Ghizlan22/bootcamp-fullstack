// src/utils/apiResponse.ts

import { Response } from 'express';

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export const sendSuccess = <T>(
  res: Response,
  data: T,
  message: string = 'Succès',
  statusCode: number = 200
) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

export const sendError = (
  res: Response,
  message: string = 'Erreur',
  statusCode: number = 500,
  error?: string
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    error: error || message
  });
};

export const sendCreated = <T>(
  res: Response,
  data: T,
  message: string = 'Création réussie'
) => {
  return sendSuccess(res, data, message, 201);
};

export const sendNotFound = (
  res: Response,
  message: string = 'Ressource non trouvée'
) => {
  return sendError(res, message, 404, message);
};

export const sendBadRequest = (
  res: Response,
  message: string = 'Requête invalide'
) => {
  return sendError(res, message, 400, message);
};

export const sendUnauthorized = (
  res: Response,
  message: string = 'Non authentifié'
) => {
  return sendError(res, message, 401, message);
};

export const sendForbidden = (
  res: Response,
  message: string = 'Accès interdit'
) => {
  return sendError(res, message, 403, message);
};

export const sendConflict = (
  res: Response,
  message: string = 'Conflit avec ressource existante'
) => {
  return sendError(res, message, 409, message);
};

export const sendServerError = (
  res: Response,
  message: string = 'Erreur interne du serveur'
) => {
  return sendError(res, message, 500, message);
};