export declare enum DateRange {
    CURRENT_MONTH = "current",
    LAST_2_MONTHS = "last2",
    LAST_3_MONTHS = "last3"
}
export declare class SummaryQueryDto {
    range?: DateRange;
    month?: string;
    tripId?: number;
}
