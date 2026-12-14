import { migrate } from "../src/db.mjs";

await migrate();
console.log("migrate: done");
