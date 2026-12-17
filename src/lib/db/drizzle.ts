import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import dotenv from "dotenv";

dotenv.config();

type Database = PostgresJsDatabase<typeof schema>;
type SqlClient = ReturnType<typeof postgres>;

let sqlClient: SqlClient | undefined;
let database: Database | undefined;

function getSqlClient() {
  if (!sqlClient) {
    const connectionString = process.env.POSTGRES_URL;
    if (!connectionString) {
      throw new Error("POSTGRES_URL environment variable is not set");
    }
    sqlClient = postgres(connectionString);
  }
  return sqlClient;
}

function getDatabase() {
  if (!database) {
    database = drizzle(getSqlClient(), { schema });
  }
  return database;
}

function bindMember<T extends object>(target: T, property: PropertyKey) {
  const value = Reflect.get(target, property);
  return typeof value === "function" ? value.bind(target) : value;
}

export const client = new Proxy({} as SqlClient, {
  get(_target, property) {
    return bindMember(getSqlClient(), property);
  },
});

export const db = new Proxy({} as Database, {
  get(_target, property) {
    return bindMember(getDatabase(), property);
  },
});
