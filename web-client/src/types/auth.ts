import { User } from "./user";

export enum ActionType {
    READ = "READ",
    CREATE = "CREATE",
    UPDATE = "UPDATE",
    DELETE = "DELETE",
    EXPORT = "EXPORT",
    APPROVE = "APPROVE",
    REJECT = "REJECT",
    ASSIGN = "ASSIGN",
    UNASSIGN = "UNASSIGN",
    COMMENT = "COMMENT",
    VIEW = "VIEW",
    CLOSE = "CLOSE",
    REOPEN = "REOPEN"
}

export interface Privilege{
 resource :string;
 action : ActionType;
 authority: string;
 description: string;
}

export interface Role {
    role : string;
    description?: string | null;
    privileges? : Privilege[];
}


export interface AuthResponse{
    access_token : string;
    token_type : string;
    expires_in : number;
    refresh_token : string;
    refresh_expires_in : number;
    user : User;    
}