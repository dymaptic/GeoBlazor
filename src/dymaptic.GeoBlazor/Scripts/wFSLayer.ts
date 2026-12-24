// override generated code in this file
import WFSLayerGenerated from './wFSLayer.gb';
import type WFSLayer from '@arcgis/core/layers/WFSLayer';
export default class WFSLayerWrapper extends WFSLayerGenerated {

    constructor(layer: WFSLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetWFSLayer(result, this.layerId, this.viewId);
    }

    async getFeatureReduction(): Promise<any> {
        const jsFeatureReduction = this.layer.featureReduction;
        const { buildDotNetIFeatureReduction } = await import('./iFeatureReduction');
        return await buildDotNetIFeatureReduction(jsFeatureReduction);
        
    }
    
    async setFeatureReduction(featureReduction: any) {
        const { buildJsIFeatureReduction } = await import('./iFeatureReduction');
        const jsFeatureReduction = await buildJsIFeatureReduction(featureReduction);
        this.layer.featureReduction = jsFeatureReduction;
    }

    async setSpatialReference(spatialReference: any): Promise<void> {
        const {buildJsSpatialReference} = await import('./spatialReference');
        this.layer.spatialReference = buildJsSpatialReference(spatialReference) as any;
    }
}

export async function buildJsWFSLayer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsWFSLayerGenerated} = await import('./wFSLayer.gb');
    // simplify the object, it might have been loaded from the server and contain stuff that will break
    delete dotNetObject.wfsCapabilities;
    return await buildJsWFSLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetWFSLayer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetWFSLayerGenerated} = await import('./wFSLayer.gb');
    return await buildDotNetWFSLayerGenerated(jsObject, layerId, viewId);
}
