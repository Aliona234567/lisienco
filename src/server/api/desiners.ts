import Elysia from "elysia";
import { db } from "../db";
import { and, eq } from "drizzle-orm";
import z from "zod/v4";
import { brand } from "../db/brand";
import { desiners } from "../db/desiners";



export const desinersRouter = new Elysia({
    prefix: "/desiners"
})
.get("/", async () => {
    return await db.query.desiners.findMany({
        where: eq(desiners.isDeleted, false)
    })
})
.get("/:id", async ({ params }) => {
    return await db.query.desiners.findFirst({
        where: eq(desiners.id, params.id)
    })
})
.post("/", async ({ body }) => {
    return await db.insert(desiners).values({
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
    await db.update(desiners).set({
        name: body.name,
        photoId: body.photoId,
    })
    .where(eq(desiners.id, params.id))
}, {
    body: z.object({
        name: z.string(),
        photoId: z.number(),
    })
})
.delete("/:id", async ({ params }) => {
    await db.update(desiners).set({
        isDeleted: true
    })
    .where(eq(desiners.id, params.id))
})
