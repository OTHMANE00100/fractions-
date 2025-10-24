import { Level } from './types';

export const LEVELS: Level[] = [
  { id: 1, title: 'Niveau 1', description: 'Somme de fractions' },
  { id: 2, title: 'Niveau 2', description: 'Soustraction de fractions' },
  { id: 3, title: 'Niveau 3', description: 'Produit de fractions' },
  { id: 4, title: 'Niveau 4', description: 'Division de fractions' },
  { id: 5, title: 'Niveau 5', description: 'Opérations mélangées' },
  { id: 6, title: 'Niveau 6', description: 'Équations du premier degré' },
  { id: 7, title: 'Niveau 7', description: 'Problèmes à résoudre' },
];

export const LEVEL_COLORS = [
  '#4CAF50', // Level 1: Green
  '#FFA726', // Level 2: Orange
  '#FFEB3B', // Level 3: Yellow
  '#29B6F6', // Level 4: Light Blue
  '#AB47BC', // Level 5: Purple
  '#EF5350', // Level 6: Red
  '#1E88E5', // Level 7: Deep Blue
];

export const TOTAL_QUESTIONS_PER_LEVEL = 10;
export const TIME_PER_LEVEL_SECONDS = 60;