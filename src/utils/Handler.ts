export interface Handler{
    execute(...agrs:any):Promise<void>;
}