import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CreateMessageDTO } from "./dtos/create-message.dto";

@Controller('messages') // Class Decorators
export class MessagesController {

    @Get() // Method Decorators
    listMessages() { }

    @Post()
    createMessage(@Body() body: CreateMessageDTO) {
        console.log(body)
    }

    @Get("/:id")
    getMessage(@Param("id") id: string) {
        console.log(id)
    }
}
