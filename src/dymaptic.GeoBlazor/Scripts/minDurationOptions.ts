import { buildJsMinDurationOptionsGenerated } from './minDurationOptions.gb';
import { buildDotNetMinDurationOptionsGenerated } from './minDurationOptions.gb';
export function buildDotNetMinDurationOptions(jsObject: any): any {
    return buildDotNetMinDurationOptionsGenerated(jsObject);
}

export function buildJsMinDurationOptions(dotNetObject: any): any {
    return buildJsMinDurationOptionsGenerated(dotNetObject);
}
