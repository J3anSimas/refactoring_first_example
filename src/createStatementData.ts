class PerformanceCalculator {
    performance: Performance;
    play: Play;
    constructor(aPerformance: Performance, aPlay: Play) {
        this.play = aPlay;
        this.performance = aPerformance;
    }
    get amount(): number {
        throw new Error(`subclass responsibility`);
    }
    get volumeCredits(): number {
        let result = 0;
        // add volume credits
        result += Math.max(this.performance.audience - 30, 0);
        // add extra credit for every ten comedy attendees
        return result;
    }

}
class TragedyCalculator extends PerformanceCalculator {
    override get amount(): number {
        let result = 40000;
        if (this.performance.audience > 30) {
            result += 1000 * (this.performance.audience - 30);
        }
        return result;
    }
}
class ComedyCalculator extends PerformanceCalculator {
    override get amount(): number {
        let result = 30000;
        if (this.performance.audience > 20) {
            result += 10000 + 500 * (this.performance.audience - 20);
        }
        result += 300 * this.performance.audience;
        return result;
    }
    override get volumeCredits(): number {
        // add volume credits
        // add extra credit for every ten comedy attendees
        return super.volumeCredits + Math.floor(this.performance.audience / 5);
    }
}
function createPerformanceEnhancerCalculator(aPerformance: Performance, aPlay: Play) {
    switch (aPlay.type) {
        case "tragedy": return new TragedyCalculator(aPerformance, aPlay);
        case "comedy": return new ComedyCalculator(aPerformance, aPlay);
        default:
            throw new Error(`unknown type: ${aPlay.type}`);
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
    const calculator = createPerformanceEnhancerCalculator(aPerformance, playFor(aPerformance, plays));
    const result = Object.assign({}, aPerformance);
    result.play = calculator.play;
    result.amount = calculator.amount;
    result.volumeCredits = calculator.volumeCredits;
    return result;
}
function totalVolumeCredits(data: StatementData): number {
    return data.performances?.reduce((acc, va) => acc + va.volumeCredits, 0) ?? 0;
}
function totalAmount(data: StatementData): number {
    return data.performances?.reduce((acc, va) => acc + va.amount, 0) ?? 0;
}
function playFor(aPerformance: Performance, plays: Record<string, Play>): Play {
    if (!aPerformance?.playID) throw new Error(`playID is missing`);
    const play = plays[aPerformance.playID];
    if (!play) throw new Error(`play not found: ${aPerformance.playID}`);
    return play;
}