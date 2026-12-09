import { MongoClient, type Db } from "mongodb"

const globalForMongo = globalThis as unknown as {
    mongoDb?: Promise<Db>
}

export function getDb() {
    if (!globalForMongo.mongoDb) {
        const client = new MongoClient(process.env.BETTER_AUTH_DB_URI as string)
        globalForMongo.mongoDb = client.connect().then((connected) => connected.db("hireloopdb"))
    }

    return globalForMongo.mongoDb
}
