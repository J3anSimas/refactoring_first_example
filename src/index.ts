import fs from "node:fs";
import createStatementData from "./createStatementData";
const plays = JSON.parse(fs.readFileSync("plays.json", "utf-8")) as Record<string, Play>;
const invoices = JSON.parse(fs.readFileSync("invoices.json", "utf-8")) as Record<string, Invoice>;

function statement(invoice: Invoice, plays: Record<string, Play>): string {
    return renderPlainText(createStatementData(invoice, plays));
}
function renderPlainText(data: StatementData): string {
    let result = `Statement for ${data.customer}\n`;
    if (data.performances === undefined) return result;
    if (data.totalAmount === undefined) return result;
    for (let perf of data.performances) {
        result += ` ${perf.play.name}: ${usd(perf.amount / 100)} (${perf.audience
            } seats)\n`;
    }
    result += `Amount owed is ${usd(data.totalAmount / 100)}\n`;
    result += `You earned ${data.totalVolumeCredits} credits\n`;

    function usd(aNumber: number): string {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
        }).format(aNumber);
    }
    return result;
}
const firstInvoice = invoices[0];
if (!firstInvoice) throw new Error("No invoice found");
console.log(statement(firstInvoice, plays));
