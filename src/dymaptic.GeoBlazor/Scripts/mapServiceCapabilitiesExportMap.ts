import { buildDotNetMapServiceCapabilitiesExportMapGenerated } from './mapServiceCapabilitiesExportMap.gb';
import { buildJsMapServiceCapabilitiesExportMapGenerated } from './mapServiceCapabilitiesExportMap.gb';

export function buildDotNetMapServiceCapabilitiesExportMap(jsObject: any): any {
    return buildDotNetMapServiceCapabilitiesExportMapGenerated(jsObject);
}

export function buildJsMapServiceCapabilitiesExportMap(dotNetObject: any): any {
    return buildJsMapServiceCapabilitiesExportMapGenerated(dotNetObject);
}
