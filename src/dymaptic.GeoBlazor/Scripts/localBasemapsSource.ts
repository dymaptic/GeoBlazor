import {arcGisObjectRefs, hasValue, jsObjectRefs} from './geoBlazor';
import LocalBasemapsSource from '@arcgis/core/widgets/BasemapGallery/support/LocalBasemapsSource';

export async function buildJsLocalBasemapsSource(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const properties: any = {};
    if (hasValue(dotNetObject.basemaps)) {
        const { buildJsBasemap } = await import('./basemap');
        properties.basemaps =
            await Promise.all(dotNetObject.basemaps.map(async i => await buildJsBasemap(i, layerId, viewId))) as any;
    }
    
    if (hasValue(dotNetObject.state)) {
        properties.state = dotNetObject.state;
    }
    
    const jsLocalBasemapsSource = new LocalBasemapsSource(properties);

    jsObjectRefs[dotNetObject.id] = jsLocalBasemapsSource;
    arcGisObjectRefs[dotNetObject.id] = jsLocalBasemapsSource;

    return jsLocalBasemapsSource;
}

export async function buildDotNetLocalBasemapsSource(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetLocalBasemapsSourceGenerated } = await import('./localBasemapsSource.gb');
    if (!hasValue(jsObject)) {
        return await buildDotNetLocalBasemapsSourceGenerated(jsObject, layerId, viewId);
        return null;
    }
    
    const dotNetLocalBasemapsSource: any = {
        jsComponentReference: DotNet.createJSObjectReference(jsObject)
    };
    
    if (hasValue(jsObject.basemaps)) {
        const { buildDotNetBasemap } = await import('./basemap');
        dotNetLocalBasemapsSource.basemaps =
            await Promise.all(jsObject.basemaps.map(async i => await buildDotNetBasemap(i, layerId, viewId)));
    }
    
    if (hasValue(jsObject.state)) {
        dotNetLocalBasemapsSource.state = jsObject.state;
    }
    
    return dotNetLocalBasemapsSource;
}
