import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../app/generated/prisma/client";

const globalForPrisma = global as unknown as { prisma?: PrismaClient };
const url = new URL(process.env.DATABASE_URL!);
function createPrismaClient() {
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.slice(1),
    connectionLimit: 5,
    ssl: url.searchParams.get("sslaccept") === "strict" ? true : undefined,
    connectTimeout: 10000,
  });
  return new PrismaClient({ adapter });
}

const prisma = globalForPrisma.prisma ?? createPrismaClient();
export default prisma;

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
