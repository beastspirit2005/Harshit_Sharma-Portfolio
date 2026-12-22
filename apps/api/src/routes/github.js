import { Router } from 'express';
import { getGitHubPulse } from '../controllers/githubController.js';

export const githubRouter = Router();

githubRouter.get('/', getGitHubPulse);
