// override generated code in this file
import CSVLayerGenerated from './cSVLayer.gb';
import type CSVLayer from '@arcgis/core/layers/CSVLayer';
export default class CSVLayerWrapper extends CSVLayerGenerated {

    constructor(layer: CSVLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetCSVLayer(result, this.layerId, this.viewId);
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

export async function buildJsCSVLayer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsCSVLayerGenerated} = await import('./cSVLayer.gb');
    return await buildJsCSVLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetCSVLayer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetCSVLayerGenerated} = await import('./cSVLayer.gb');
    return await buildDotNetCSVLayerGenerated(jsObject, layerId, viewId);
}
