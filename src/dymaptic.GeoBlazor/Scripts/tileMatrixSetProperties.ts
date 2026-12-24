import { buildDotNetTileMatrixSetPropertiesGenerated } from './tileMatrixSetProperties.gb';
import { buildJsTileMatrixSetPropertiesGenerated } from './tileMatrixSetProperties.gb';

export function buildDotNetTileMatrixSetProperties(jsObject: any): any {
    return buildDotNetTileMatrixSetPropertiesGenerated(jsObject);
}

export function buildJsTileMatrixSetProperties(dotNetObject: any): any {
    return buildJsTileMatrixSetPropertiesGenerated(dotNetObject);
}
