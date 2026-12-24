// override generated code in this file
import WebMapGenerated from './webMap.gb';
import type WebMap from '@arcgis/core/WebMap';
import {arcGisObjectRefs, esriConfig, hasValue, replaceMapBasemap, replaceMapGround} from './geoBlazor';

export default class WebMapWrapper extends WebMapGenerated {

    constructor(component: WebMap) {
        super(component);

        // ArcGIS 5.0 turned WebMap into a Map: WebMap extends WebDocument2D, which extends EsriMap
        // (node_modules/@arcgis/core/WebDocument2D.d.ts). A WebMap instance therefore owns `add`,
        // `addMany`, `remove`, `removeMany`, `removeAll`, `reorder`, `layers`, `tables`, `allLayers`,
        // `findLayerById` and the rest directly, and it has neither `operationalLayers` (renamed to
        // `layers` in 5.0) nor `map`.
        //
        // The generated wrapper in webMap.gb.ts still reaches all of those through `this.component.map`,
        // because the C# base class `Map` is implemented by the `arcgis-map` web component, whose real
        // Map instance does live on `.map`. For WebMap the component *is* the map, so every one of those
        // calls died on an undefined collection (`Cannot read properties of undefined (reading 'add')`).
        //
        // A self-referential `map` alias adapts the generated code instead of re-implementing ~18 members
        // in this file, which would drift from the generator. It is non-enumerable, so JSON serialization,
        // removeCircularReferences, and ArcGIS's own toJSON never see it.
        Object.defineProperty(this.component, 'map', {
            get: () => this.component,
            configurable: true,
            enumerable: false
        });
    }

    async setBasemap(value: any): Promise<void> {
        await replaceMapBasemap(this, value);
    }

    async setGround(value: any): Promise<void> {
        await replaceMapGround(this, value);
    }
}

export async function buildJsWebMap(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    // return the live instance, a duplicate build would steal its layers away from the rendered map
    if (hasValue(dotNetObject.id) && arcGisObjectRefs.hasOwnProperty(dotNetObject.id!)) {
        return arcGisObjectRefs[dotNetObject.id!];
    }

    const { buildJsWebMapGenerated } = await import('./webMap.gb');
    let webmap;
    if (hasValue(dotNetObject.portalItem?.excludeApiKey) && dotNetObject.portalItem?.excludeApiKey) {
        esriConfig.apiKey = null;
        // this will be re-added in GeoBlazor's `AuthenticationManager` on the next MapView.
    }
    try {
        webmap = await buildJsWebMapGenerated(dotNetObject, layerId, viewId);
    } catch (e) {
        if (!hasValue(dotNetObject.portalItem?.excludeApiKey) || dotNetObject.portalItem?.excludeApiKey === false) {
            console.error(e);
            console.warn('WebMap: Failed to load WebMap with API key. Trying again without API key. To avoid this issue, set the property ExcludeApiKey="true" on the WebMap PortalItem in GeoBlazor. https://docs.geoblazor.com/pages/classes/dymaptic.GeoBlazor.Components.PortalItem.html#portalitemexcludeapikey-property');
            esriConfig.apiKey = null;
            // this will be re-added in GeoBlazor's `AuthenticationManager` on the next MapView.
            webmap = await buildJsWebMapGenerated(dotNetObject, layerId, viewId);
        } else {
            throw e;
        }
    }
    
    return webmap;
}

export async function buildDotNetWebMap(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetWebMapGenerated } = await import('./webMap.gb');
    return await buildDotNetWebMapGenerated(jsObject, layerId, viewId);
}
