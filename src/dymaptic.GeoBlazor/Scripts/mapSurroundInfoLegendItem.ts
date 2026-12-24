import { buildDotNetMapSurroundInfoLegendItemGenerated } from './mapSurroundInfoLegendItem.gb';
import { buildJsMapSurroundInfoLegendItemGenerated } from './mapSurroundInfoLegendItem.gb';

export function buildDotNetMapSurroundInfoLegendItem(jsObject: any): any {
    return buildDotNetMapSurroundInfoLegendItemGenerated(jsObject);
}

export function buildJsMapSurroundInfoLegendItem(dotNetObject: any): any {
    return buildJsMapSurroundInfoLegendItemGenerated(dotNetObject);
}
