import { IsInt } from "class-validator";

export class UnLikeDto{
    @IsInt()
    userId: number
}