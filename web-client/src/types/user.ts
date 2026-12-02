
export interface UserProfile{
    fullname : string;
    picture: string;
}
export interface User extends BaseModel{
    id: string;
    username : string;
    email : string;
    user_group : string;
    profile: UserProfile;
    
    role :  string;
    privileges : string[];
}
