import { IsInt, IsString } from "class-validator";

export class newDirectDto{
    
    @IsInt()
    senderId: number

    @IsInt()
    reciverId: number

    @IsString()
    content: string
}