import { buildDotNetStopsByDatesGenerated } from './stopsByDates.gb';
import { buildJsStopsByDatesGenerated } from './stopsByDates.gb';

export function buildDotNetStopsByDates(jsObject: any): any {
    return buildDotNetStopsByDatesGenerated(jsObject);
}

export function buildJsStopsByDates(dotNetObject: any): any {
    return buildJsStopsByDatesGenerated(dotNetObject);
}
