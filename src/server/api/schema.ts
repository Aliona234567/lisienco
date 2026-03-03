import Elysia from "elysia";
import { db } from "../db";
import { and, eq } from "drizzle-orm";
import z from "zod/v4";

import { schema } from "../db/schema";



export const schemaRouter = new Elysia({
    prefix: "/schema"
})
.get("/", async () => {
    return await db.query.schema.findMany({
        where: eq(schema.isDeleted, false)
    })
})
.get("/:id", async ({ params }) => {
    return await db.query.schema.findFirst({
        where: eq(schema.id, params.id)
    })
})
.post("/", async ({ body }) => {
    return await db.insert(schema).values({
        name: body.name,
        descripcion: body.name,
        photoId: body.photoId,
        zadieId: body.zadieId,
        brandId: body.brandId,
        desinersId: body.desinersId

    }).returning()
}, {
    body: z.object({
        name: z.string(),
        descripcion: z.string(),
        photoId: z.number(),
        zadieId: z.string(),
        brandId: z.string(),
        desinersId: z.string()
        
    })
})
.put("/:id", async ({ params, body}) => {
    await db.update(schema).set({
        name: body.name,
        descripcion: body.name,
        photoId: body.photoId,
        zadieId: body.zadieId,
        brandId: body.brandId,
        desinersId: body.desinersId
    })
    .where(eq(schema.id, params.id))
}, {
    body: z.object({
        name: z.string(),
        descripcion: z.string(),
        photoId: z.number(),
        zadieId: z.string(),
        brandId: z.string(),
        desinersId: z.string()
        
    })
})
.delete("/:id", async ({ params }) => {
    await db.update(schema).set({
        isDeleted: true
    })
    .where(eq(schema.id, params.id))
})
