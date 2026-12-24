import KMLSublayerGenerated from './kMLSublayer.gb';
import type KMLSublayer from '@arcgis/core/layers/support/KMLSublayer';

export async function buildJsKMLSublayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsKMLSublayerGenerated } = await import('./kMLSublayer.gb');
    return await buildJsKMLSublayerGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetKMLSublayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetKMLSublayerGenerated } = await import('./kMLSublayer.gb');
    return await buildDotNetKMLSublayerGenerated(jsObject, layerId, viewId);
}

export default class KMLSublayerWrapper extends KMLSublayerGenerated {

    constructor(component: KMLSublayer) {
        super(component);
    }

}
