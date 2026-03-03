import Elysia from "elysia";

import { treaty } from "@elysiajs/eden";
import { zadieRouter } from "./zadie";
import { desinersRouter } from "./desiners";
import { brandRouter } from "./brand";
import { schemaRouter } from "./schema";


export const app = new Elysia({
    prefix: "/api"
})
.use(brandRouter)
.use(schemaRouter)
.use(desinersRouter)
.use(zadieRouter)


export const api = treaty(app).api


export type App = typeof app