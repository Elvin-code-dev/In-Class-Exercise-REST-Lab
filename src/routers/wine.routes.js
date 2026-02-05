import express from 'express';
import * as wineController from '../controllers/wine.controller.js';

const router = express.Router();

//Get all the wines
router.get('/wines', wineController.getWines);

//Get wine by id

router.get("/wines/:id", wineController.getWineById);

router.post("/wines", wineController.createWine);

router.put("/wines/:id", wineController.updateWine);

router.delete("/wines/:id", wineController.deleteWine);

export default router;