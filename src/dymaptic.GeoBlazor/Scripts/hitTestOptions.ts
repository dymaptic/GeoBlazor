import { buildDotNetHitTestOptionsGenerated } from './hitTestOptions.gb';
import { buildJsHitTestOptionsGenerated } from './hitTestOptions.gb';
import { arcGisObjectRefs } from './geoBlazor';
import { lookupJsGraphicById } from './arcGisJsInterop';
import { applyHitTestFilters } from './hitTestFilters';

export function buildDotNetHitTestOptions(jsObject: any): any {
    return buildDotNetHitTestOptionsGenerated(jsObject);
}

// The generated builder only copies ArcGIS's own `include`/`exclude`. GeoBlazor's HitTestOptions names its targets
// by ID instead, so resolve those IDs to the registered layers and graphics here; see hitTestFilters.ts.
export function buildJsHitTestOptions(dotNetObject: any): any {
    return applyHitTestFilters(buildJsHitTestOptionsGenerated(dotNetObject), dotNetObject, {
        byGeoBlazorId: id => arcGisObjectRefs[id] ?? lookupJsGraphicById(id, null, null),
        views: registeredViews
    });
}

// Every ArcGIS view GeoBlazor has registered. The generated hitTest callers pass only the options, so an ArcGIS layer
// or graphic ID is looked up across the registered views; ArcGIS layer IDs are unique, so this finds the same layer.
function registeredViews(): any[] {
    return [...new Set(Object.values(arcGisObjectRefs).filter(ref =>
        typeof ref?.declaredClass === 'string' && ref.declaredClass.startsWith('esri.views.') && ref.map))];
}
