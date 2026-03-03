import Elysia from "elysia";
import { db } from "../db";
import { and, eq } from "drizzle-orm";
import z from "zod/v4";

import { zadie } from "../db/zadie";



export const zadieRouter = new Elysia({
    prefix: "/zadie"
})
.get("/", async () => {
    return await db.query.desiners.findMany({
        where: eq(zadie.isDeleted, false)
    })
})
.get("/:id", async ({ params }) => {
    return await db.query.zadie.findFirst({
        where: eq(zadie.id, params.id)
    })
})
.post("/", async ({ body }) => {
    return await db.insert(zadie).values({
        name: body.name,
        photoId: body.photoId,
    }).returning()
}, {
    body: z.object({
        name: z.string(),
        photoId: z.number(),
    })
})
.put("/:id", async ({ params, body}) => {
    await db.update(zadie).set({
        name: body.name,
        photoId: body.photoId,
    })
    .where(eq(zadie.id, params.id))
}, {
    body: z.object({
        name: z.string(),
        photoId: z.number(),
    })
})
.delete("/:id", async ({ params }) => {
    await db.update(zadie).set({
        isDeleted: true
    })
    .where(eq(zadie.id, params.id))
})
