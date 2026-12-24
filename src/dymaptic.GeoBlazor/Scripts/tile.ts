import { buildJsTileGenerated } from './tile.gb';
import { buildDotNetTileGenerated } from './tile.gb';

export function buildDotNetTile(jsObject: any): any {
    return buildDotNetTileGenerated(jsObject);
}

export function buildJsTile(dotNetObject: any): any {
    return buildJsTileGenerated(dotNetObject);
}
