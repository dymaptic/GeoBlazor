import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {applyHitTestFilters} from '../hitTestFilters.ts';
import type {HitTestTargetLookups} from '../hitTestFilters.ts';

// Doubles shaped like ArcGIS objects: each carries a declaredClass, and collections expose toArray().
function collection(items: any[]): any {
    return {toArray: () => items};
}

const featureLayer: any = {declaredClass: 'esri.layers.FeatureLayer', id: 'feature-1', type: 'feature'};
const marker: any = {declaredClass: 'esri.Graphic', attributes: {OBJECTID: 7}};
const viewGraphic: any = {declaredClass: 'esri.Graphic', attributes: {OBJECTID: '12'}};
const graphicsLayer: any = {
    declaredClass: 'esri.layers.GraphicsLayer', id: 'graphics-1', type: 'graphics', graphics: collection([marker])
};
const basemapLayer: any = {declaredClass: 'esri.layers.VectorTileLayer', id: 'basemap-1', type: 'vector-tile'};
const view: any = {
    map: {allLayers: collection([basemapLayer, featureLayer, graphicsLayer])},
    graphics: collection([viewGraphic])
};

const registered: Record<string, any> = {'gb-feature': featureLayer, 'gb-marker': marker};
const lookups: HitTestTargetLookups = {
    byGeoBlazorId: id => registered[id] ?? null,
    views: () => [view]
};

// What the generated builder produces: it copies `include`/`exclude` exactly as .NET sent them.
function generated(dotNetObject: any): any {
    const jsOptions: any = {};
    if (dotNetObject.include?.length > 0) jsOptions.include = dotNetObject.include;
    if (dotNetObject.exclude?.length > 0) jsOptions.exclude = dotNetObject.exclude;
    return jsOptions;
}

function apply(dotNetObject: any): any {
    return applyHitTestFilters(generated(dotNetObject), dotNetObject, lookups);
}

describe('applyHitTestFilters', () => {
    it('includes the layer registered under a GeoBlazor ID, so a hit test skips the basemap', () => {
        const options: any = apply({includeByGeoBlazorId: ['gb-feature']});

        assert.deepEqual(options.include, [featureLayer]);
        assert.equal(options.exclude, undefined);
    });

    it('resolves ArcGIS layer IDs and graphic OBJECTIDs across the view, its graphics and its graphics layers', () => {
        const options: any = apply({includeLayersByArcGISId: ['feature-1'], includeGraphicsByArcGISId: [7, 12]});

        assert.deepEqual(options.include, [featureLayer, viewGraphic, marker]);
    });

    it('builds exclude lists the same way', () => {
        const options: any = apply({excludeByGeoBlazorId: ['gb-marker'], excludeLayersByArcGISId: ['basemap-1']});

        assert.deepEqual(options.exclude, [marker, basemapLayer]);
        assert.equal(options.include, undefined);
    });

    it('turns the serialized layers and graphics in Include/Exclude into the registered ArcGIS objects', () => {
        const options: any = apply({
            include: [{id: 'gb-feature', type: 'feature'}],
            exclude: [{id: 'gb-marker', geometry: null}]
        });

        assert.deepEqual(options.include, [featureLayer]);
        assert.deepEqual(options.exclude, [marker]);
    });

    it('combines Include with the ID filters, keeps ArcGIS objects as they are, and lists each target once', () => {
        const options: any = apply({
            include: [featureLayer, [{id: 'gb-feature'}]],
            includeLayersByArcGISId: ['graphics-1', 'feature-1']
        });

        assert.deepEqual(options.include, [featureLayer, graphicsLayer]);
    });

    it('never passes .NET data on to ArcGIS, and narrows to nothing when an Include item is not registered', () => {
        const options: any = apply({include: [{id: 'unknown'}]});

        assert.deepEqual(options.include, []);
    });

    it('leaves the options untouched when no filter is set, and narrows when an ID resolves to nothing', () => {
        assert.deepEqual(apply({}), {});
        assert.deepEqual(apply({includeByGeoBlazorId: ['unknown'], includeLayersByArcGISId: null}), {include: []});
        assert.equal(applyHitTestFilters(null, {includeByGeoBlazorId: ['gb-feature']}, lookups), null);
    });

    it('drops an unregistered Exclude item, because excluding nothing is the same as not excluding it', () => {
        const options: any = apply({excludeByGeoBlazorId: ['unknown']});

        assert.equal('exclude' in options, false);
    });

    it('matches a graphic OBJECTID whatever case the attribute key uses', () => {
        const lowerCased: any = {declaredClass: 'esri.Graphic', attributes: {objectid: 12}};
        const mixedCase: any = {declaredClass: 'esri.Graphic', attributes: {ObjectId: 7}};
        const caseLookups: HitTestTargetLookups = {
            byGeoBlazorId: id => registered[id] ?? null,
            views: () => [{
                map: {allLayers: collection([])},
                graphics: collection([lowerCased, mixedCase])
            }]
        };

        const options: any = applyHitTestFilters({}, {includeGraphicsByArcGISId: ['12', '7']}, caseLookups);

        assert.deepEqual(options.include, [lowerCased, mixedCase]);
    });
});
