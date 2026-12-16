export interface Command{
    name:string;
    description:string;
    permessions:number[];
    dev:boolean;
    disable:boolean;

    execute(...agrs: any):Promise<void>;
}