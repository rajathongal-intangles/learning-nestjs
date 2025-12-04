import { Controller, Module, Get } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

@Controller() // We tell nest we are implementing a controller using this decorator.
class AppController {

    @Get() // a get request
    getRootRoute() {
        return "Hello World from Nest App";
    }
}

@Module({
    controllers: [AppController]
})
class AppModule {

}

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    await app.listen(3009)
}

bootstrap();