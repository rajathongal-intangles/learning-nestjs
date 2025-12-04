import { Controller, Get } from "@nestjs/common";

@Controller("/app") // We tell nest we are implementing a controller using this decorator.
export class AppController {

    @Get() // a get request
    getRootRoute() {
        return "Hello World from Nest App";
    }

    @Get("/inner") // a get request
    getInnerRoute() {
        return "Hello World from Inner Route";
    }
}
