import express from 'express';
import { analyzeReport, getReportAnalysis } from '../controller/geminiController.js';

const geminiRouter = express.Router();

geminiRouter.post('/analyze', analyzeReport);
geminiRouter.get('/analysis/:reportId', getReportAnalysis);

export default geminiRouter;