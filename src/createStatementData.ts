class PerformanceEnhancer {
    performance: Performance;
    play: Play;
    constructor(aPerformance: Performance, aPlay: Play) {
        this.play = aPlay;
        this.performance = aPerformance;
    }
}
export default function createStatementData(invoice: Invoice, plays: Record<string, Play>): StatementData {
    const statementData: StatementData = {};
    statementData.customer = invoice.customer;
    statementData.performances = invoice.performances.map(p => enrichPerformance(p, plays));
    statementData.totalAmount = totalAmount(statementData);
    statementData.totalVolumeCredits = totalVolumeCredits(statementData);
    return statementData;

}
function enrichPerformance(aPerformance: Performance, plays: Record<string, Play>): Performance {
    const calculator = new PerformanceEnhancer(aPerformance, playFor(aPerformance, plays));
    const result = Object.assign({}, aPerformance);
    result.play = calculator.play;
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
function playFor(aPerformance: Performance, plays: Record<string, Play>): Play {
    if (!aPerformance?.playID) throw new Error(`playID is missing`);
    const play = plays[aPerformance.playID];
    if (!play) throw new Error(`play not found: ${aPerformance.playID}`);
    return play;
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