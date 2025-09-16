class ResponseStatus {
    static codes: {[key: string]: number} = {
        success: 200,
        created: 201,
        accepted: 202,
        resetContent: 205,
        badRequest: 400,
        unauthorized: 401,
        forbidden: 403,
        notFound: 404,
        conflict: 409,
        unprocessableEntity: 422,
        upgradeRequired: 426,
        internalServerError: 500,
        serviceUnavailable: 503
    };
 
    static messages: {[key: number]: string} = {
        200: "Data synchronization successful. Your information is up-to-date.",
        201: "Your data has been saved and will be synced with the cloud when possible.",
        202: "Your request is queued and will be processed once connectivity is restored.",
        205: "Sync complete. You can now enter new data.",
        400: "There was an error with your submission. Please check your data and try again.",
        401: "Access denied. Please authenticate to access the requested resource or action.",
        403: "You do not have permission for this operation. Check your access rights.",
        404: "The requested resource could not be found. Please check the URL or resource ID.",
        409: "A conflict was detected with your data. Please resolve it and try again.",
        422: "Your request cannot be processed due to data integrity rules. Please review your data and try again.",
        426: "An app update is required to continue. Please update to the latest version.",
        500: "An unexpected error occurred on the server. Please try again later.",
        503: "The service is currently unavailable. Please try again later. Your changes have been saved locally."
    };
 
    static getMessage(code: number): string {
        return this.messages[code] || "An unknown error occurred.";
    }
}
 
export { ResponseStatus };