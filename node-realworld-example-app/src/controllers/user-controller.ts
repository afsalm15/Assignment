import { Request, Response } from "express";
import user from '../services/user'
import {ResponseStatus} from '../constants/responseStatus'
 
 
export const getUser = async (req: Request, res: Response) => {
    try {
        res.status(200).json({ messege: 'success' });
        // const result = await pool.request().query("SELECT * FROM Roles");
        // res.json(result.recordset);
    } catch (err) {
        res.status(500).json({ error: err });
    }
};

export const createUserData = async (req: Request, res: Response): Promise<void> => {
    console.log('111111111111111')
    try {
        const response = await user.createUser(req.body);
        res.status(response.status).send({ message: response.message || ResponseStatus.getMessage(response.status), data: response.data });
    } catch (error: any) {
        res.status(400).send({ message: ResponseStatus.getMessage(400), error: error.message || error });
    }
};

export const loginUserData = async (req: Request, res: Response): Promise<void> => {
    try {
        const response = await user.loginUser(req.body);
        res.status(response.status).send({ message: response.message || ResponseStatus.getMessage(response.status), data: response.data });
    } catch (error: any) {
        res.status(400).send({ message: ResponseStatus.getMessage(400), error: error.message || error });
    }
};


 