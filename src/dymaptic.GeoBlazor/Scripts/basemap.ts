import BasemapGenerated from './basemap.gb';
// override generated code in this file
import Basemap from '@arcgis/core/Basemap';
import type MapView from '@arcgis/core/views/MapView';
import { arcGisObjectRefs, jsObjectRefs, hasValue, destroySupersededMapPart } from './geoBlazor';

export async function buildJsBasemap(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildJsBasemapGenerated} = await import('./basemap.gb');
    return await buildJsBasemapGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetBasemap(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const {buildDotNetBasemapGenerated} = await import('./basemap.gb');
    return await buildDotNetBasemapGenerated(jsObject, layerId, viewId);
}

export default class BasemapWrapper extends BasemapGenerated {

    constructor(component: Basemap) {
        super(component);
    }

    // Override the generated setStyle. ArcGIS applies a Basemap's `style` only when the Basemap is
    // (re)loaded; mutating `style` on an already-loaded Basemap (as the generated code does) updates
    // the style id but does NOT reload the basemap's layers or fire `layerview-create`. To change the
    // basemap style at runtime we must replace the Basemap on the view's map with a new one built from
    // the new style — this reloads the layers and fires the expected view events.
    async setStyle(value: any): Promise<void> {
        const { buildJsBasemapStyle } = await import('./basemapStyle');
        const jsStyle = await buildJsBasemapStyle(value);

        const view = hasValue(this.viewId) ? arcGisObjectRefs[this.viewId!] as MapView : null;
        if (hasValue(view) && hasValue(view.map)) {
            const newBasemap = new Basemap({ style: jsStyle });
            const previousBasemap = view.map.basemap;
            view.map.basemap = newBasemap;

            // Repoint GeoBlazor references at the live basemap so later calls (e.g. GetStyle) resolve.
            this.component = newBasemap;
            if (hasValue(this.geoBlazorId)) {
                arcGisObjectRefs[this.geoBlazorId!] = newBasemap;
                jsObjectRefs[this.geoBlazorId!] = this;
            }

            destroySupersededMapPart(previousBasemap, newBasemap);
        } else {
            // No rendered view context yet — fall back to setting the style directly.
            this.component.style = jsStyle;
        }
    }

}
