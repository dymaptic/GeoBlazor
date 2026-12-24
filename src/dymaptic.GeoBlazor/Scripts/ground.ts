import GroundGenerated from './ground.gb';
// override generated code in this file
import { hasValue } from './geoBlazor';
import type Ground from '@arcgis/core/Ground';

export async function buildJsGround(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    if (hasValue(dotNetObject.worldElevation) && dotNetObject.worldElevation) {
        return 'world-elevation';
    }
    if (hasValue(dotNetObject.worldTopoBathymetry) && dotNetObject.worldTopoBathymetry) {
        return 'world-topobathymetry';
    }
    
    const { buildJsGroundGenerated } = await import('./ground.gb');
    return await buildJsGroundGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetGround(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetGroundGenerated} = await import('./ground.gb');
    return await buildDotNetGroundGenerated(jsObject, layerId, viewId);
}

export default class GroundWrapper extends GroundGenerated {

    constructor(component: Ground) {
        super(component);
    }
    
}
