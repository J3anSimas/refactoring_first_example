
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