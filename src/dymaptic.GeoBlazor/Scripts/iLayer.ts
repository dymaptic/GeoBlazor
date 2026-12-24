import { arcGisObjectRefs, buildJsLayer, hasValue } from './geoBlazor';
import { buildDotNetLayer } from './layer';

export async function buildDotNetILayer(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    if (!hasValue(jsObject)) {
        return null;
    }

    // override for sublayers, pass layers to buildJsLayer
    switch (jsObject.declaredClass) {
        case 'esri.layers.Sublayer':
            const { buildDotNetSublayer } = await import('./sublayer');

            return await buildDotNetSublayer(jsObject, layerId, viewId);
        case 'esri.layers.SubtypeSublayer':
            try {

                const { buildDotNetSubtypeSublayer } = await import('./subtypeSublayer');

                return await buildDotNetSubtypeSublayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        
        default:
            return await buildDotNetLayer(jsObject, layerId, viewId);
    }
}

export async function buildJsILayer(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }
    
    if (arcGisObjectRefs.hasOwnProperty(dotNetObject.id) && hasValue(arcGisObjectRefs[dotNetObject.id])) {
        return arcGisObjectRefs[dotNetObject.id];
    }
        
    // override for sublayers, pass layers to buildJsLayer
    switch (dotNetObject.geoBlazorClassName) {
    
        case 'Sublayer':
            const { buildJsSublayer } = await import('./sublayer');

            return await buildJsSublayer(dotNetObject, layerId, viewId);

        case 'SubtypeSublayer':
            try {
                const { buildJsSubtypeSublayer } = await import('./subtypeSublayer');

                return await buildJsSubtypeSublayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }

        default: 
            return await buildJsLayer(dotNetObject, layerId, viewId);
    }
}
