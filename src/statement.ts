import createStatementData from "./createStatementData";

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

    return result;
}
function htmlStatement(invoice: Invoice, plays: Record<string, Play>): string {
    return renderHtml(createStatementData(invoice, plays));
}
function renderHtml(data: StatementData) {
    let result = `<h1>Statement for ${data.customer}</h1>\n`;
    if (data.performances === undefined) return result;
    if (data.totalAmount === undefined) return result;
    result += `<table>\n`;
    result += `<tr><th>Play</th><th>Seats</th><th>Cost</th></tr>`;
    for (let perf of data.performances) {
        result += ` <tr><td>${perf.play.name}</td><td>${perf.audience
            }</td><td>${usd(perf.amount / 100)}</td></tr>\n`;
    }
    result += `</table>\n`;
    result += `<p>Amount owed is <em>${usd(data.totalAmount / 100)}</em></p>\n`;
    result += `<p>You earned <em>${data.totalVolumeCredits}</em> credits</p>\n`;
    return result;
}



function usd(aNumber: number): string {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
    }).format(aNumber);
}

export { statement, htmlStatement };
