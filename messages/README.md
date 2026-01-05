<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

## Project setup

```bash
npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Description

![AppPurpose](./assets/1.png)
![Route1](./assets/2.png)
![Route2](./assets/3.png)
![Route3](./assets/4.png)
![Final App Structure](./assets/5.png)

## Create modules using NestCLI

``` cmd
nest generate module messages // messages is your module name
```

## Create controllers using NestCLI

```cmd
nest generate controller messages/messages --flat
```

module(folder)/controller(name) - messages/messages
![command structure for controller](./assets/6.png)

## Routing options

### Option 1

![Routing option 1](./assets/7.png)

### Option 2 (Opted)

![Routing option 2](./assets/8.png)

## Access HTTP headers by decorators

![HTTP Decorators](./assets/9.png)

## Pipes

### Validation Pipe for all incoming requests

![Validation pipes](./assets/10.png)

### Setting up automatic validations

![Setting Up Validation pipes](./assets/11.png)

#### Note

- We usually do step 1 once on the module or in `main.ts`.
- We repeat steps 2-4.
- Step involves creating **DTOs (Data Transfer Object)**  
![DTO INfo](./assets//12.png)
- Class Validator validates on data by converting the json object into class transformer functional methods for example getters and setters.
- Class transformer converts json objects into helpful methods which can be customised example getters and setters.
![class-validator-transformer](./assets/13.png)
- How Type Info is preserved in DTOs ?
![PreserveInfoDTO](./assets//14.png)
We never directly run typerscript code they are converted to JS. Take a look at the tsconfig file and find these lines

```json
  "experimentalDecorators": true, // core nest 
  "emitDecoratorMetadata": true // core nest 
```