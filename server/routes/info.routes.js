import express from 'express';
import { createinfo, deleteinfo, getAllInfo, getInfoByID,  } from '../controller/info.controller.js';

const infoRouter = express.Router();


infoRouter.get('/info/getById/:id',getInfoByID);
infoRouter.post('/info/create', createinfo);
infoRouter.get('/info/get-all',getAllInfo);
infoRouter.delete('/info/delete/:id', deleteinfo);


export default infoRouter;