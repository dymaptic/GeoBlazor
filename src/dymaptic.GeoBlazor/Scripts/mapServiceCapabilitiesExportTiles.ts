import { buildDotNetMapServiceCapabilitiesExportTilesGenerated } from './mapServiceCapabilitiesExportTiles.gb';
import { buildJsMapServiceCapabilitiesExportTilesGenerated } from './mapServiceCapabilitiesExportTiles.gb';

export function buildDotNetMapServiceCapabilitiesExportTiles(jsObject: any): any {
    return buildDotNetMapServiceCapabilitiesExportTilesGenerated(jsObject);
}

export function buildJsMapServiceCapabilitiesExportTiles(dotNetObject: any): any {
    return buildJsMapServiceCapabilitiesExportTilesGenerated(dotNetObject);
}
