import SublayerGenerated from './sublayer.gb';
// override generated code in this file
import type Sublayer from '@arcgis/core/layers/support/Sublayer';
import { hasValue } from './geoBlazor';

export async function buildJsSublayer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsSublayerGenerated} = await import('./sublayer.gb');
    return await buildJsSublayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetSublayer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetSublayerGenerated} = await import('./sublayer.gb');
    const dnObject = await buildDotNetSublayerGenerated(jsObject, layerId, viewId);
    if (hasValue(jsObject.sublayers) && jsObject.sublayers.items.length > 0) {
        dnObject.sublayers = [];
        for (let i = 0; i < jsObject.sublayers.items.length; i++) {
            const sublayer = jsObject.sublayers.items[i];
            dnObject.sublayers[i] = await buildDotNetSublayer(sublayer, layerId, viewId);
        }
    }
    return dnObject;
}

export default class SublayerWrapper extends SublayerGenerated {

    constructor(component: Sublayer) {
        super(component);
    }
    
}
