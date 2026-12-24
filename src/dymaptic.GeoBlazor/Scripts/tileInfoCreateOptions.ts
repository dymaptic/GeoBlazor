import { buildJsTileInfoCreateOptionsGenerated } from './tileInfoCreateOptions.gb';
import { buildDotNetTileInfoCreateOptionsGenerated } from './tileInfoCreateOptions.gb';

export function buildDotNetTileInfoCreateOptions(jsObject: any): any {
    return buildDotNetTileInfoCreateOptionsGenerated(jsObject);
}

export function buildJsTileInfoCreateOptions(dotNetObject: any): any {
    return buildJsTileInfoCreateOptionsGenerated(dotNetObject);
}
