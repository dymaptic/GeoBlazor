import { buildDotNetMapSurroundInfoLegendPropertiesGenerated } from './mapSurroundInfoLegendProperties.gb';
import { buildJsMapSurroundInfoLegendPropertiesGenerated } from './mapSurroundInfoLegendProperties.gb';

export function buildDotNetMapSurroundInfoLegendProperties(jsObject: any): any {
    return buildDotNetMapSurroundInfoLegendPropertiesGenerated(jsObject);
}

export function buildJsMapSurroundInfoLegendProperties(dotNetObject: any): any {
    return buildJsMapSurroundInfoLegendPropertiesGenerated(dotNetObject);
}
