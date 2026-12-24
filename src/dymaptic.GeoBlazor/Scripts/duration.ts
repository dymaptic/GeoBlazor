import { buildDotNetDurationGenerated } from './duration.gb';
import { buildJsDurationGenerated } from './duration.gb';

export function buildDotNetDuration(jsObject: any): any {
    return buildDotNetDurationGenerated(jsObject);
}

export function buildJsDuration(dotNetObject: any): any {
    return buildJsDurationGenerated(dotNetObject);
}
