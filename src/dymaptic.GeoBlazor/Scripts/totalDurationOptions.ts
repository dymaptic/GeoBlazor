import { buildDotNetTotalDurationOptionsGenerated } from './totalDurationOptions.gb';
import { buildJsTotalDurationOptionsGenerated } from './totalDurationOptions.gb';

export function buildDotNetTotalDurationOptions(jsObject: any): any {
    return buildDotNetTotalDurationOptionsGenerated(jsObject);
}

export function buildJsTotalDurationOptions(dotNetObject: any): any {
    return buildJsTotalDurationOptionsGenerated(dotNetObject);
}
