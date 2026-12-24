import MapGenerated from './map.gb';
// override generated code in this file
import type { ArcgisMap as Map } from '@arcgis/map-components/dist/components/arcgis-map';
import { replaceMapBasemap, replaceMapGround } from './geoBlazor';

// The wrapper holds the <arcgis-map> element: the C# Map's members are generated from the element, which is a
// map and a view in one, and the core @arcgis/core/Map is the object the element holds on `.map`. The applier
// below is generated from the same property list as buildJsMapGenerated, so buildView can construct a core map
// and hand the component's payload to the one routine the wrapper also uses.
export { applyCoreMapProperties } from './map.gb';

export async function buildJsMap(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsMapGenerated } = await import('./map.gb');
    return await buildJsMapGenerated(dotNetObject, layerId, viewId);
}     

export async function buildDotNetMap(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetMapGenerated } = await import('./map.gb');
    return await buildDotNetMapGenerated(jsObject, layerId, viewId);
}

export default class MapWrapper extends MapGenerated {

    constructor(component: Map) {
        super(component);
    }

    async setBasemap(value: any): Promise<void> {
        await replaceMapBasemap(this, value);
    }

    async setGround(value: any): Promise<void> {
        await replaceMapGround(this, value);
    }

}
