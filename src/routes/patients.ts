// src/routes/patients.ts

import express, { Request, Response } from 'express';
import { Patient } from '../models/Patient';
import { log } from '../utils/logger';
import {
  sendSuccess,
  sendCreated,
  sendNotFound,
  sendBadRequest,
  sendConflict
} from '../utils/apiResponse';

const router = express.Router();

let patients: Patient[] = [
  {
    id: 1,
    firstName: 'Jean',
    lastName: 'Dupont',
    dateOfBirth: '1985-06-15',
    phone: '0123456789',
    email: 'jean.dupont@email.com',
    address: '12 rue de Paris, 75001 Paris',
    createdAt: new Date()
  },
  {
    id: 2,
    firstName: 'Marie',
    lastName: 'Martin',
    dateOfBirth: '1990-03-22',
    phone: '0987654321',
    email: 'marie.martin@email.com',
    address: '8 avenue Victor Hugo, 69002 Lyon',
    createdAt: new Date()
  }
];

// GET /patients
router.get('/', (req: Request, res: Response) => {
  log.info('GET /patients appelé', { count: patients.length });
  return sendSuccess(res, patients, 'Patients récupérés');
});

// GET /patients/:id
router.get('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const patient = patients.find(p => p.id === id);

  if (!patient) {
    log.error('Patient non trouvé', { id });
    return sendNotFound(res, `Patient ID ${id} non trouvé`);
  }

  log.info('Patient récupéré', { id });
  return sendSuccess(res, patient, 'Patient récupéré');
});

// POST /patients
router.post('/', (req: Request, res: Response) => {
  const { firstName, lastName, dateOfBirth, phone, email, address } = req.body;

  if (!firstName || !lastName || !dateOfBirth || !phone || !email || !address) {
    log.error('Création échouée - champs manquants');
    return sendBadRequest(res, 'Tous les champs sont requis');
  }

  const existingPatient = patients.find(p => p.email === email);
  if (existingPatient) {
    log.error('Création échouée - email déjà utilisé', { email });
    return sendConflict(res, 'Email déjà utilisé');
  }

  const newPatient: Patient = {
    id: patients.length + 1,
    firstName,
    lastName,
    dateOfBirth,
    phone,
    email,
    address,
    createdAt: new Date()
  };

  patients.push(newPatient);
  log.info('Patient créé', { id: newPatient.id, email: newPatient.email });

  return sendCreated(res, newPatient, 'Patient créé');
});

// PUT /patients/:id
router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const { firstName, lastName, dateOfBirth, phone, email, address } = req.body;
  const patient = patients.find(p => p.id === id);

  if (!patient) {
    log.error('Modification échouée - non trouvé', { id });
    return sendNotFound(res, `Patient ID ${id} non trouvé`);
  }

  if (email && email !== patient.email) {
    const existingPatient = patients.find(p => p.email === email && p.id !== id);
    if (existingPatient) {
      log.error('Modification échouée - email déjà utilisé', { email });
      return sendConflict(res, 'Email déjà utilisé');
    }
  }

  if (firstName) patient.firstName = firstName;
  if (lastName) patient.lastName = lastName;
  if (dateOfBirth) patient.dateOfBirth = dateOfBirth;
  if (phone) patient.phone = phone;
  if (email) patient.email = email;
  if (address) patient.address = address;

  log.info('Patient modifié', { id });
  return sendSuccess(res, patient, 'Patient modifié');
});

// DELETE /patients/:id
router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const patientIndex = patients.findIndex(p => p.id === id);

  if (patientIndex === -1) {
    log.error('Suppression échouée - non trouvé', { id });
    return sendNotFound(res, `Patient ID ${id} non trouvé`);
  }

  patients.splice(patientIndex, 1);
  log.info('Patient supprimé', { id });

  return sendSuccess(res, null, 'Patient supprimé');
});

export default router;