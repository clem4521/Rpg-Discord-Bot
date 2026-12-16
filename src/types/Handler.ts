export interface Handler{
    execute(...agrs:unknown[]):Promise<void>;
}