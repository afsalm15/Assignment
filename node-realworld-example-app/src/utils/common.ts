const generateResponse = (
    statusCode: number,
    payload: any = null,
    message: string = "",
): any => {
    return {
        status: statusCode,
        data: payload,
        message,
    };
};
 
 
export {
    generateResponse
};