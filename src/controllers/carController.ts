import { Request, Response, NextFunction } from 'express';
import { getAllCars, addCar } from '../services/carService';

export const getCars = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const cars = await getAllCars();
    res.json(cars);
  } catch (err) {
    next(err);
  }
};

export const createCar = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const newCar = await addCar(req.body);
    res.status(201).json(newCar);
  } catch (err) {
    next(err);
  }
};
