import { ResponseStatus } from '../constants/responseStatus';
import { generateResponse } from '../utils/common';
import { getAllUserData, createUserData, loginUserData, getUserDataById } from '../data/userData';
 
 
const getAllUser = async (): Promise<any> => {
    try {
        const resp = await getAllUserData();
        if (resp) {
            return generateResponse(ResponseStatus.codes.success, resp);
        }
        return generateResponse(ResponseStatus.codes.notFound, []);
    } catch (error) {
        throw error;
    }
};
 
const getUserById = async (data: any): Promise<any> => {
    try {
        const resp = await getUserDataById(data);
        if (resp) {
            return generateResponse(ResponseStatus.codes.success, resp);
        }
        return generateResponse(ResponseStatus.codes.notFound, []);
    } catch (error) {
        throw error;
    }
};
 

const createUser = async (data: any): Promise<any> => {
    try {
        console.log('222222222222222222')
        const resp = await createUserData(data);
        if (resp) {
            return generateResponse(ResponseStatus.codes.success, resp);
        }
        return generateResponse(ResponseStatus.codes.notFound, []);
    } catch (error) {
        throw error;
    }
}

const loginUser = async (data: any): Promise<any> => {
    try {
        console.log('222222222222222222')
        const resp = await loginUserData(data);
        if (resp) {
            return generateResponse(ResponseStatus.codes.success, resp);
        }
        return generateResponse(ResponseStatus.codes.notFound, []);
    } catch (error) {
        throw error;
    }
}

export default {
    createUser,
    loginUser,
}