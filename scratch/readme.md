# Nest JS Introduction

**Nest (NestJS) is a framework** for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with and fully supports TypeScript (yet still enables developers to code in pure JavaScript) and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Reactive Programming).

Under the hood, Nest makes use of robust HTTP Server frameworks like Express (the default) and optionally can be configured to use Fastify as well!

Nest provides a level of abstraction above these common Node.js frameworks (Express/Fastify), but also exposes their APIs directly to the developer. This gives developers the freedom to use the myriad of third-party modules which are available for the underlying platform.

To run mainV0 or main file in scratch folder use `npx ts-node-dev src/main.ts`

## NPM Packages

![Used NPM packages overview](./assets/1.png "Used NPM packages overview")

## Available HTTP implementation to use in Nest App

### Nest natively does not support HTTP implementation for that we can either use Fastify or Express Adapter.

![HTTP](./assets/2.png "Available HTTP Implementation for Nest App")

## Basic Server Operations vs Nest Operations

### Basic Server operations
![Basic Server](./assets/3.png "Basic Server")

### Nest Server operations, nest provides tools to help in each of these steps more like decorators you can invoke or define.
![NestTools](./assets/4.png "Nest Tools")

### Some More Nest Tools
![MoreNestTools](./assets/5.png "More on Nest Tools")

## Nest Basic Conventions

![BasicConventions](./assets/6.png "Basic Conventions of Nest")