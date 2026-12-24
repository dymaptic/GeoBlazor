// Turns GeoBlazor's ID-based hit-test filters into the layer and graphic objects ArcGIS's `include` and `exclude`
// expect. Kept free of ArcGIS imports so the translation can be unit tested; the caller supplies the lookups.
//
// The C# HitTestOptions takes its targets two ways: directly, as the layers and graphics in Include/Exclude, and by
// ID (IncludeByGeoBlazorId, IncludeLayersByArcGISId, IncludeGraphicsByArcGISId and the matching Exclude lists).
// Either way .NET can only send data, not the live JavaScript objects. The generated builder copies `include` and
// `exclude` as that data and ignores the ID lists, so without this translation every filter was lost and a hit test
// searched every layer, basemap included.

export interface HitTestTargetLookups {
    // The layer or graphic GeoBlazor registered under this ID, or null when nothing is registered.
    byGeoBlazorId(id: string): any | null;
    // The ArcGIS views whose map layers and graphics an ArcGIS ID can refer to.
    views(): any[];
}

type FilterKind = 'include' | 'exclude';

const filterNames: Record<FilterKind, { geoBlazor: string, layers: string, graphics: string }> = {
    include: {
        geoBlazor: 'includeByGeoBlazorId',
        layers: 'includeLayersByArcGISId',
        graphics: 'includeGraphicsByArcGISId'
    },
    exclude: {
        geoBlazor: 'excludeByGeoBlazorId',
        layers: 'excludeLayersByArcGISId',
        graphics: 'excludeGraphicsByArcGISId'
    }
};

// Builds ArcGIS's `include`/`exclude` from the .NET options: the layers and graphics passed directly in
// HitTestOptions.Include/Exclude, plus every target the ID filters name.
export function applyHitTestFilters(jsOptions: any, dotNetObject: any, lookups: HitTestTargetLookups): any {
    if (jsOptions === null || jsOptions === undefined || dotNetObject === null || dotNetObject === undefined) {
        return jsOptions;
    }

    for (const kind of ['include', 'exclude'] as FilterKind[]) {
        const directItems: any[] = flatten(jsOptions[kind]);
        const idFilters: number = suppliedIdCount(dotNetObject, filterNames[kind]);
        const targets: any[] = [
            ...resolveDirectItems(directItems, lookups),
            ...resolveTargets(dotNetObject, filterNames[kind], lookups)
        ];

        if (targets.length === 0) {
            warnUnresolved(kind, directItems.length + idFilters, 0);

            if (kind === 'include' && (directItems.length > 0 || idFilters > 0)) {
                // An include was asked for and none of it resolved. Dropping the key would turn "only these" into
                // "everything, basemap included"; an empty list keeps the restriction. An unresolved exclude needs
                // no such care, because excluding nothing is the same as not excluding it.
                jsOptions[kind] = [];
                continue;
            }

            // Whatever the generated builder copied here was .NET data, not ArcGIS objects; never hand it to ArcGIS.
            delete jsOptions[kind];
            continue;
        }

        warnUnresolved(kind, directItems.length + idFilters, targets.length);
        jsOptions[kind] = [...new Set(targets)];
    }

    return jsOptions;
}

// The number of ArcGIS IDs the .NET options name for one filter kind.
function suppliedIdCount(dotNetObject: any, names: { geoBlazor: string, layers: string, graphics: string }): number {
    return idsOf(dotNetObject[names.geoBlazor]).length
        + idsOf(dotNetObject[names.layers]).length
        + idsOf(dotNetObject[names.graphics]).length;
}

// A filter that was asked for but did not resolve is a caller bug, not a default: say so instead of letting the
// hit test quietly search more than it was told to.
function warnUnresolved(kind: FilterKind, supplied: number, resolved: number): void {
    if (resolved < supplied) {
        console.warn(`GeoBlazor: ${supplied - resolved} of ${supplied} ${kind} hit-test targets did not resolve`
            + ' to a registered layer or graphic.');
    }
}

// The generated builder copies Include/Exclude as .NET sent them: serialized layers and graphics carrying their
// GeoBlazor `id`, not the ArcGIS objects. An entry that is already an ArcGIS object (it has a declaredClass) is kept;
// any other entry is looked up by its GeoBlazor ID, and dropped when nothing is registered under it.
function resolveDirectItems(items: any, lookups: HitTestTargetLookups): any[] {
    const resolved: any[] = [];

    for (const item of flatten(items)) {
        if (typeof item?.declaredClass === 'string') {
            resolved.push(item);
            continue;
        }

        const target: any = item?.id === null || item?.id === undefined ? null : lookups.byGeoBlazorId(String(item.id));

        if (target !== null && target !== undefined) {
            resolved.push(target);
        }
    }

    return resolved;
}

// ArcGIS accepts one item or (nested) collections of items; read them all as a flat list.
function flatten(items: any): any[] {
    if (items === null || items === undefined) {
        return [];
    }

    if (Array.isArray(items) || typeof items.toArray === 'function') {
        return toArray(items).flatMap(flatten);
    }

    return [items];
}

function resolveTargets(dotNetObject: any, names: { geoBlazor: string, layers: string, graphics: string },
    lookups: HitTestTargetLookups): any[] {
    const targets: any[] = [];
    const geoBlazorIds: any[] = idsOf(dotNetObject[names.geoBlazor]);
    const layerIds: any[] = idsOf(dotNetObject[names.layers]);
    const graphicIds: any[] = idsOf(dotNetObject[names.graphics]);

    for (const id of geoBlazorIds) {
        const target: any = lookups.byGeoBlazorId(String(id));

        if (target !== null && target !== undefined) {
            targets.push(target);
        }
    }

    if (layerIds.length === 0 && graphicIds.length === 0) {
        return targets;
    }

    const wantedLayerIds: Set<string> = new Set(layerIds.map(String));
    const wantedGraphicIds: Set<string> = new Set(graphicIds.map(String));

    for (const view of lookups.views()) {
        const layers: any[] = toArray(view?.map?.allLayers);

        if (wantedLayerIds.size > 0) {
            targets.push(...layers.filter(layer => wantedLayerIds.has(String(layer?.id))));
        }

        if (wantedGraphicIds.size > 0) {
            // A graphic's ArcGIS ID is its OBJECTID attribute, read from the view's own graphics and from every
            // graphics layer in its map. The attribute key's case is not fixed, so it is matched without regard
            // to case, the way AttributesDictionary matches it.
            const graphics: any[] = [
                ...toArray(view?.graphics),
                ...layers.filter(layer => layer?.type === 'graphics').flatMap(layer => toArray(layer.graphics))
            ];
            targets.push(...graphics.filter(graphic => {
                const objectId: string | null = objectIdOf(graphic);

                return objectId !== null && wantedGraphicIds.has(objectId);
            }));
        }
    }

    return targets;
}

function idsOf(value: any): any[] {
    return Array.isArray(value) ? value.filter(id => id !== null && id !== undefined) : [];
}

// The graphic's OBJECTID attribute as text, whatever case the attribute key uses.
function objectIdOf(graphic: any): string | null {
    const attributes: any = graphic?.attributes;

    if (attributes === null || attributes === undefined) {
        return null;
    }

    for (const key of Object.keys(attributes)) {
        if (key.toLowerCase() === 'objectid') {
            const value: any = attributes[key];

            return value === null || value === undefined ? null : String(value);
        }
    }

    return null;
}

// ArcGIS collections expose toArray(); plain arrays (and test doubles) are used as they are.
function toArray(collection: any): any[] {
    if (collection === null || collection === undefined) {
        return [];
    }

    if (typeof collection.toArray === 'function') {
        return collection.toArray();
    }

    return Array.isArray(collection) ? collection : [];
}
