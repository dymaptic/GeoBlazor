import { buildJsHistogramResultGenerated } from './histogramResult.gb';
import { buildDotNetHistogramResultGenerated } from './histogramResult.gb';

export function buildDotNetHistogramResult(jsObject: any): any {
    return buildDotNetHistogramResultGenerated(jsObject);
}

export function buildJsHistogramResult(dotNetObject: any): any {
    return buildJsHistogramResultGenerated(dotNetObject);
}
