import express from 'express';
const citiesRouter = express.Router();

import { getCities, getCity, postCity, putCity, deleteCity } from '../controller/cities.js';

citiesRouter.get('/cities', getCities);
citiesRouter.get('/cities/:id',getCity);
citiesRouter.post('/cities', postCity);
citiesRouter.put('/cities/:id', putCity);
citiesRouter.delete('/cities/:id', deleteCity);

export {
    citiesRouter
};
