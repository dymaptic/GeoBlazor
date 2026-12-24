import { buildJsMapSurroundInfoLegendGenerated } from './mapSurroundInfoLegend.gb';
import { buildDotNetMapSurroundInfoLegendGenerated } from './mapSurroundInfoLegend.gb';

export function buildDotNetMapSurroundInfoLegend(jsObject: any): any {
    return buildDotNetMapSurroundInfoLegendGenerated(jsObject);
}

export function buildJsMapSurroundInfoLegend(dotNetObject: any): any {
    return buildJsMapSurroundInfoLegendGenerated(dotNetObject);
}
