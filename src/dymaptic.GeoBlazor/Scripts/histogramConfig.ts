import { buildJsHistogramConfigGenerated } from './histogramConfig.gb';
import { buildDotNetHistogramConfigGenerated } from './histogramConfig.gb';

export function buildDotNetHistogramConfig(jsObject: any): any {
    return buildDotNetHistogramConfigGenerated(jsObject);
}

export function buildJsHistogramConfig(dotNetObject: any): any {
    return buildJsHistogramConfigGenerated(dotNetObject);
}
