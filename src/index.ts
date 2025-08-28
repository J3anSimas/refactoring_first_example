import fs from "node:fs";
type Invoice = {
    customer: string;
    performances: Performance[];
};
type Performance = {
    playID: string;
    audience: number;
    amount: number;
    volumeCredits: number;
    play: Play;
};
type Play = {
    id: string;
    name: string;
    type: "tragedy" | "comedy";
};
type StatementData = {
    customer?: string;
    performances?: Performance[];
    totalAmount?: number;
    totalVolumeCredits?: number;
};
const plays = JSON.parse(fs.readFileSync("plays.json", "utf-8"));
const invoices = JSON.parse(fs.readFileSync("invoices.json", "utf-8"));

function statement(invoice: Invoice): string {
    return renderPlainText(createStatementData(invoice));
}
function createStatementData(invoice: Invoice): StatementData {
    const statementData: StatementData = {};
    statementData.customer = invoice.customer;
    statementData.performances = invoice.performances.map(enrichPerformance);
    statementData.totalAmount = totalAmount(statementData);
    statementData.totalVolumeCredits = totalVolumeCredits(statementData);
    return statementData;

    function enrichPerformance(aPerformance: Performance): Performance {
        const result = Object.assign({}, aPerformance);
        result.play = playFor(result);
        result.amount = amountFor(result);
        result.volumeCredits = volumeCreditsFor(result);
        return result;
    }
    function totalVolumeCredits(data: StatementData): number {
        return data.performances?.reduce((acc, va) => acc + va.volumeCredits, 0) ?? 0;
    }
    function totalAmount(data: StatementData): number {
        return data.performances?.reduce((acc, va) => acc + va.amount, 0) ?? 0;
    }
    function amountFor(aPerformance: Performance): number {
        let result = 0;
        switch (aPerformance.play?.type) {
            case "tragedy":
                result = 40000;
                if (aPerformance.audience > 30) {
                    result += 1000 * (aPerformance.audience - 30);
                }
                break;
            case "comedy":
                result = 30000;
                if (aPerformance.audience > 20) {
                    result += 10000 + 500 * (aPerformance.audience - 20);
                }
                result += 300 * aPerformance.audience;
                break;
            default:
                throw new Error(`unknown type: ${aPerformance.play.type}`);
        }
        return result;
    }
    function playFor(aPerformance: Performance): Play {
        return plays[aPerformance.playID];
    }
    function volumeCreditsFor(aPerformance: Performance): number {
        let result = 0;
        // add volume credits
        result += Math.max(aPerformance.audience - 30, 0);
        // add extra credit for every ten comedy attendees
        if ("comedy" === aPerformance.play.type)
            result += Math.floor(aPerformance.audience / 5);
        return result;
    }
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
console.log(statement(invoices[0]));
