import { IsInt, IsString } from "class-validator"

export class newMessageDto {
    @IsInt()
    senderId: number

    @IsString()
    content: string
}