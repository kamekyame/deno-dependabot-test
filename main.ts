import * as Core from "kkmm-core";
import { Hono } from "@hono/hono";

const app = new Hono();

console.log("Hello, world!");
console.log(Core);
console.log(app);
