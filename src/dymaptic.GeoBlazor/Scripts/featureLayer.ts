import type FeatureLayer from '@arcgis/core/layers/FeatureLayer';
import FeatureLayerGenerated from './featureLayer.gb';
import type Query from '@arcgis/core/rest/support/Query';
import type FeatureSet from '@arcgis/core/rest/support/FeatureSet';
import type {
    DotNetDomain,
    DotNetFeatureLayer,
    DotNetFeatureSet,
    DotNetField,
    DotNetGraphic,
    DotNetPopupTemplate,
    DotNetQuery,
    DotNetRelationshipQuery,
    DotNetTopFeaturesQuery
} from './definitions';
import {hasValue, lookupJsGraphicById, toJsSet} from './geoBlazor';
import type Graphic from '@arcgis/core/Graphic';
import {buildDotNetPopupTemplate} from './popupTemplate';
import {buildJsGraphic} from './graphic';
import type {CreatePopupTemplateOptions} from '@arcgis/core/support/popupUtils';

export default class FeatureLayerWrapper extends FeatureLayerGenerated {

    constructor(layer: FeatureLayer) {
        super(layer);
    }
    async createPopupTemplate(options: CreatePopupTemplateOptions | null): Promise<DotNetPopupTemplate> {
        const jsPopupTemplate = options === null
            ? this.layer.createPopupTemplate()
            : this.layer.createPopupTemplate(jsOptionsFor(options));
        return await buildDotNetPopupTemplate(jsPopupTemplate);
    }

    async load(signal: AbortSignal): Promise<any> {
        const options = {signal: signal};
        const result = await this.layer.load(options);
        return await buildDotNetFeatureLayer(result, this.layerId, this.viewId);
    }

    async queryExtent(query: DotNetQuery, signal: AbortSignal): Promise<any> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const {buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }
        const {buildDotNetExtent} = await import('./extent');
        const result = await this.layer.queryExtent(jsQuery, {signal: signal});
        return {
            count: result.count,
            extent: buildDotNetExtent(result.extent)
        };
    }

    async queryFeatures(query: DotNetQuery | null, signal: AbortSignal):
    Promise<DotNetFeatureSet | null> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const {buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }

        const featureSet = await this.layer.queryFeatures(jsQuery, {signal: signal});

        const {buildDotNetFeatureSet} = await import('./featureSet');
        return await buildDotNetFeatureSet(featureSet, this.geoBlazorId, this.viewId);
    }

    async queryFeatureCount(query: DotNetQuery, signal: AbortSignal): Promise<number> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const {buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }
        return await this.layer.queryFeatureCount(jsQuery, {signal: signal});
    }

    async queryObjectIds(query: DotNetQuery, signal: AbortSignal): Promise<number[]> {
        let jsQuery: Query | null = null;
        if (hasValue(query)) {
            const {buildJsQuery} = await import('./query');
            jsQuery = buildJsQuery(query) as Query;
        }
        const result = await this.layer.queryObjectIds(jsQuery, {signal: signal});
        return result as number[];
    }

    async queryRelatedFeatures(query: DotNetRelationshipQuery, signal: AbortSignal): Promise<any | null> {
        const {buildJsRelationshipQuery} = await import('./relationshipQuery');
        const jsQuery = await buildJsRelationshipQuery(query);
        const featureSetsDictionary = await this.layer.queryRelatedFeatures(jsQuery, {signal: signal});
        const graphicsDictionary: any = {};
        const {buildDotNetFeatureSet} = await import('./featureSet');
        for (const prop in featureSetsDictionary) {
            if (featureSetsDictionary.hasOwnProperty(prop)) {
                const featureSet = featureSetsDictionary[prop] as FeatureSet;
                graphicsDictionary[prop] = await buildDotNetFeatureSet(featureSet, this.geoBlazorId, this.viewId);
            }
        }
        return graphicsDictionary;
    }

    async queryRelatedFeaturesCount(query: DotNetRelationshipQuery, signal: AbortSignal):
    Promise<Record<string, number>> {
        const {buildJsRelationshipQuery} = await import('./relationshipQuery');
        const jsQuery = await buildJsRelationshipQuery(query);
        return await this.layer.queryRelatedFeaturesCount(jsQuery, {signal: signal});
    }
    async queryTopFeatures(query: DotNetTopFeaturesQuery, signal: AbortSignal): Promise<DotNetFeatureSet | null> {
        const {buildJsTopFeaturesQuery} = await import('./topFeaturesQuery');
        const jsQuery = await buildJsTopFeaturesQuery(query);
        const featureSet = await this.layer.queryTopFeatures(jsQuery, {signal: signal});
        const {buildDotNetFeatureSet} = await import('./featureSet');
        return await buildDotNetFeatureSet(featureSet, this.geoBlazorId, this.viewId);
    }

    async queryTopFeatureCount(query: DotNetTopFeaturesQuery, signal: AbortSignal): Promise<number> {
        const {buildJsTopFeaturesQuery} = await import('./topFeaturesQuery');
        const jsQuery = await buildJsTopFeaturesQuery(query);
        return await this.layer.queryTopFeatureCount(jsQuery, {signal: signal});
    }

    async queryTopObjectIds(query: DotNetTopFeaturesQuery, signal: AbortSignal): Promise<number[]> {
        const {buildJsTopFeaturesQuery} = await import('./topFeaturesQuery');
        const jsQuery = await buildJsTopFeaturesQuery(query);
        return await this.layer.queryTopObjectIds(jsQuery, {signal: signal});
    }

    async queryTopFeaturesExtent(query: DotNetTopFeaturesQuery, signal: AbortSignal): Promise<any> {
        const {buildJsTopFeaturesQuery} = await import('./topFeaturesQuery');
        const jsQuery = await buildJsTopFeaturesQuery(query);
        const result = await this.layer.queryTopFeaturesExtent(jsQuery, {signal: signal});
        const {buildDotNetExtent} = await import('./extent');
        return {
            count: result.count,
            extent: buildDotNetExtent(result.extent)
        };
    }

    async getFeatureReduction(): Promise<any> {
        const jsFeatureReduction = this.layer.featureReduction;
        const {buildDotNetIFeatureReduction} = await import('./iFeatureReduction');
        return await buildDotNetIFeatureReduction(jsFeatureReduction);
        
    }

    async setFeatureReduction(featureReduction: any) {
        const {buildJsIFeatureReduction} = await import('./iFeatureReduction');
        const jsFeatureReduction = await buildJsIFeatureReduction(featureReduction);
        this.layer.featureReduction = jsFeatureReduction;
    }

    async getFeatureType(graphic: DotNetGraphic): Promise<any> {
        // A readback graphic is held weakly once nothing displays it, so the lookup can miss; the DTO rebuilds it.
        const feature = lookupJsGraphicById(graphic.id as string, this.geoBlazorId, this.viewId)
            ?? buildJsGraphic(graphic);

        const result = this.layer.getFeatureType(feature as Graphic);

        const {buildDotNetFeatureType} = await import('./featureType');
        return buildDotNetFeatureType(result, this.layerId, this.viewId);
    }

    async setSpatialReference(spatialReference: any): Promise<void> {
        const {buildJsSpatialReference} = await import('./spatialReference');
        this.layer.spatialReference = buildJsSpatialReference(spatialReference) as any;
    }

    async getTemplates(): Promise<any> {
        if (!hasValue(this.layer.templates)) {
            return null;
        }

        const {buildDotNetIFeatureTemplate} = await import('./iFeatureTemplate');
        return await Promise.all(this.layer.templates!.map(
            async i => await buildDotNetIFeatureTemplate(i)));
    }

    async setTemplates(value: any): Promise<void> {
        const {buildJsIFeatureTemplate} = await import('./iFeatureTemplate');
        this.layer.templates = await Promise.all(
            value.map(async i => await buildJsIFeatureTemplate(i))) as any;
    }

    async getField(fieldName: string): Promise<DotNetField | null> {

        const result = this.layer.getField(fieldName);

        if (result != undefined) {
            const {buildDotNetField} = await import('./field');
            const field = await buildDotNetField(result);
            return field;
        }
        return null;
    }

    async getFieldDomain(fieldName: string, graphic: DotNetGraphic): Promise<DotNetDomain | null> {

        let options: any | undefined = undefined;
        if (hasValue(graphic)) {
            const featureGraphic = buildJsGraphic(graphic) as Graphic;
            options = {
                feature: featureGraphic
            };
        }
        const result = this.layer.getFieldDomain(fieldName, options);

        const {buildDotNetDomain} = await import('./domain');
        return buildDotNetDomain(result, this.layerId, this.viewId);
    }

    async clone(): Promise<DotNetFeatureLayer> {

        const result = this.layer.clone();

        return await buildDotNetFeatureLayer(result, this.layerId, this.viewId);
    }

    async refresh() {

        this.layer.refresh();
        return await buildDotNetFeatureLayer(this.layer, this.layerId, this.viewId);
    }

    async setEffect(dnEffect: any): Promise<void> {
        const {buildJsEffect} = await import('./effect');
        this.layer.effect = buildJsEffect(dnEffect);
    }
}

export async function buildJsFeatureLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildJsFeatureLayerGenerated} = await import('./featureLayer.gb');
    const jsFeatureLayer = await buildJsFeatureLayerGenerated(dotNetObject, layerId, viewId);

    if (hasValue(dotNetObject.geometryType) && hasValue(dotNetObject.source)) {
        jsFeatureLayer.geometryType = dotNetObject.geometryType;
    }

    // bug is erasing the end of some urls from properties
    if (hasValue(dotNetObject.url)) {
        jsFeatureLayer.url = dotNetObject.url;
    }

    if (hasValue(dotNetObject.source)) {
        jsFeatureLayer.source = dotNetObject.source.map(i => buildJsGraphic(i)) as any;
    }

    if (!hasValue(jsFeatureLayer.spatialReference)) {
        jsFeatureLayer.spatialReference = {wkid: 4326};
    }

    return jsFeatureLayer;
}
export async function buildDotNetFeatureLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const {buildDotNetFeatureLayerGenerated} = await import('./featureLayer.gb');
    return await buildDotNetFeatureLayerGenerated(jsObject, layerId, viewId);
}

// ArcGIS types createPopupTemplate's visibleFieldNames as a Set, and .NET can only send it as an array. The
// options type has no generated builder, so the raw interop object reaches this wrapper unchanged and has to be
// repaired here. Every other option is passed through as it arrived.
function jsOptionsFor(options: CreatePopupTemplateOptions): CreatePopupTemplateOptions {
    if (!hasValue(options.visibleFieldNames)) {
        return options;
    }

    return {...options, visibleFieldNames: toJsSet(options.visibleFieldNames)};
}
