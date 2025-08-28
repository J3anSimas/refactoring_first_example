import fs from "node:fs";
import { statement, htmlStatement } from "./statement";
const plays = JSON.parse(fs.readFileSync("plays.json", "utf-8")) as Record<string, Play>;
const invoices = JSON.parse(fs.readFileSync("invoices.json", "utf-8")) as Record<string, Invoice>;

const firstInvoice = invoices[0];
if (!firstInvoice) throw new Error("No invoice found");
console.log(statement(firstInvoice, plays));
// console.log(htmlStatement(firstInvoice, plays));
