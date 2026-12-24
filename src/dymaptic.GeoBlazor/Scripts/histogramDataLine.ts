import { buildDotNetHistogramDataLineGenerated } from './histogramDataLine.gb';
import { buildJsHistogramDataLineGenerated } from './histogramDataLine.gb';

export function buildDotNetHistogramDataLine(jsObject: any): any {
    return buildDotNetHistogramDataLineGenerated(jsObject);
}

export function buildJsHistogramDataLine(dotNetObject: any): any {
    return buildJsHistogramDataLineGenerated(dotNetObject);
}
