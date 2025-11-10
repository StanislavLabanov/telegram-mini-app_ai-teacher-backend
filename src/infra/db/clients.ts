import { PrismaClient as PostgresPrisma } from "./prisma/postgres-client";
import { PrismaClient as MongoPrisma } from "./prisma/mongo-client";

export const pg = new PostgresPrisma();
export const mongo = new MongoPrisma();
