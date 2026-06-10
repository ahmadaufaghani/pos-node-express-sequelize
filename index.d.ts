import * as express from "express-serve-static-core";

interface UserRequest {
    id: number,
    name : string,
    email : string
}


declare global {
    namespace Express {
        interface Request {
            user?: UserRequest
        }
    }
}