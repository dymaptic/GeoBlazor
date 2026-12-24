import TileInfoGenerated from './tileInfo.gb';
// override generated code in this file
import type TileInfo from '@arcgis/core/layers/support/TileInfo';

export async function buildJsTileInfo(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsTileInfoGenerated } = await import('./tileInfo.gb');
    return await buildJsTileInfoGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetTileInfo(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetTileInfoGenerated } = await import('./tileInfo.gb');
    return await buildDotNetTileInfoGenerated(jsObject, layerId, viewId);
}

export default class TileInfoWrapper extends TileInfoGenerated {

    constructor(component: TileInfo) {
        super(component);
    }
    
}
