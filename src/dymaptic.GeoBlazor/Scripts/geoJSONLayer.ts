// override generated code in this file
import type Query from '@arcgis/core/rest/support/Query';
import GeoJSONLayerGenerated from './geoJSONLayer.gb';
import type GeoJSONLayer from '@arcgis/core/layers/GeoJSONLayer';
import {hasValue} from './geoBlazor';
import type {DotNetFeatureSet, DotNetQuery} from './definitions';
export default class GeoJSONLayerWrapper extends GeoJSONLayerGenerated {

    constructor(layer: GeoJSONLayer) {
        super(layer);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetGeoJSONLayer(result, this.layerId, this.viewId);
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
    async getTemplates(): Promise<any> {
        if (!hasValue(this.layer.templates)) {
            return null;
        }

        const { buildDotNetIFeatureTemplate } = await import('./iFeatureTemplate');
        return await Promise.all(this.layer.templates!.map(
            async i => await buildDotNetIFeatureTemplate(i)));
    }

    async setTemplates(value: any): Promise<void> {
        const { buildJsIFeatureTemplate } = await import('./iFeatureTemplate');
        this.layer.templates = await Promise.all(
            value.map(async i => await buildJsIFeatureTemplate(i))) as any;
    }

    async queryFeatures(query: DotNetQuery | null, signal: AbortSignal):
    Promise<DotNetFeatureSet | null> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const { buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }

        const featureSet = await this.layer.queryFeatures(jsQuery, { signal: signal });

        const {buildDotNetFeatureSet} = await import('./featureSet');
        return await buildDotNetFeatureSet(featureSet, this.geoBlazorId, this.viewId);
    }

    async queryExtent(query: any,
        options: any): Promise<any> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const { buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }
        return await this.layer.queryExtent(jsQuery,
            options);
    }

    async queryFeatureCount(query: any,
        options: any): Promise<any> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const { buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }
        return await this.layer.queryFeatureCount(jsQuery,
            options);
    }

    async queryObjectIds(query: any,
        options: any): Promise<any> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const { buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }
        return await this.layer.queryObjectIds(jsQuery,
            options);
    }
}

export async function buildJsGeoJSONLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject.url) && hasValue(dotNetObject.sourceJSON)) {
        const blob = new Blob([dotNetObject.sourceJSON], { type: 'application/json' });
        dotNetObject.url = URL.createObjectURL(blob);
    }
    
    const {buildJsGeoJSONLayerGenerated} = await import('./geoJSONLayer.gb');
    return await buildJsGeoJSONLayerGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetGeoJSONLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetGeoJSONLayerGenerated} = await import('./geoJSONLayer.gb');
    return await buildDotNetGeoJSONLayerGenerated(jsObject, layerId, viewId);
}
