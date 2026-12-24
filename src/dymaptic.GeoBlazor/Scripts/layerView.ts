import {arcGisObjectRefs, hasValue, jsObjectRefs, lookupGeoBlazorId, resolveGeoBlazorId} from './geoBlazor';

export async function buildJsLayerView(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsLayerViewGenerated } = await import('./layerView.gb');
    return await buildJsLayerViewGenerated(dotNetObject, layerId, viewId);
}

export async function buildDotNetLayerView(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    // The view destroys its layer views on its own schedule, so an event payload can carry one that is already gone,
    // most often when the page navigates away mid-load. A destroyed layer view has nothing left to report, and its
    // getters read internals it has released.
    if (jsObject?.destroyed || !hasValue(jsObject?.layer)) {
        return null;
    }

    let dnLayerView: any;

    switch (jsObject?.layer?.type) {
        case 'csv':
            const {buildDotNetCSVLayerView} = await import('./cSVLayerView');
            dnLayerView = await buildDotNetCSVLayerView(jsObject, layerId, viewId);
            break;
        case 'feature':
            const {buildDotNetFeatureLayerView} = await import('./featureLayerView');
            dnLayerView = await buildDotNetFeatureLayerView(jsObject, layerId, viewId);
            break;
        case 'geojson':
            const {buildDotNetGeoJSONLayerView} = await import('./geoJSONLayerView');
            dnLayerView = await buildDotNetGeoJSONLayerView(jsObject, layerId, viewId);
            break;
        case 'geo-rss':
            const {buildDotNetGeoRSSLayerView} = await import('./geoRSSLayerView');
            dnLayerView = await buildDotNetGeoRSSLayerView(jsObject, layerId, viewId);
            break;
        case 'graphics':
            const {buildDotNetGraphicsLayerView} = await import('./graphicsLayerView');
            dnLayerView = await buildDotNetGraphicsLayerView(jsObject, layerId, viewId);
            break;
        case 'group':
            try {
                const {buildDotNetGroupLayerView} = await import('./groupLayerView');
                dnLayerView = await buildDotNetGroupLayerView(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
            break;
        case 'imagery':
            const {buildDotNetImageryLayerView} = await import('./imageryLayerView');
            dnLayerView = await buildDotNetImageryLayerView(jsObject, layerId, viewId);
            break;
        case 'imagery-tile':
            const {buildDotNetImageryTileLayerView} = await import('./imageryTileLayerView');
            dnLayerView = await buildDotNetImageryTileLayerView(jsObject, layerId, viewId);
            break;
        case 'kml':
            const {buildDotNetKMLLayerView} = await import('./kMLLayerView');
            dnLayerView = await buildDotNetKMLLayerView(jsObject, layerId, viewId);
            break;
        case 'wfs':
            const {buildDotNetWFSLayerView} = await import('./wFSLayerView');
            dnLayerView = await buildDotNetWFSLayerView(jsObject, layerId, viewId);
            break;
        // case 'building-scene':
        //     try {
        //         let {buildDotNetBuildingSceneLayerView} = await import('./buildingSceneLayerView');
        //         dnLayerView = await buildDotNetBuildingSceneLayerView(jsObject);
        //     } catch (e) {
        //         throw e;
        //     }
        //     break;
        case 'ogc-feature':
            try {
                const {buildDotNetOGCFeatureLayerView} = await import('./oGCFeatureLayerView');
                dnLayerView = await buildDotNetOGCFeatureLayerView(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
            break;
        case 'catalog':
            try {
                const {buildDotNetCatalogLayerView} = await import('./catalogLayerView');
                dnLayerView = await buildDotNetCatalogLayerView(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
            break;
        case 'catalog-footprint':
            try {
                const {buildDotNetCatalogFootprintLayerView} = await import('./catalogFootprintLayerView');
                dnLayerView = await buildDotNetCatalogFootprintLayerView(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
            break;
        case 'catalog-dynamic-group':
            try {
                const {buildDotNetCatalogDynamicGroupLayerView} = await import('./catalogDynamicGroupLayerView');
                dnLayerView = await buildDotNetCatalogDynamicGroupLayerView(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
            break;
        // case 'point-cloud':
        //     try {
        //         let {buildDotNetPointCloudLayerView} = await import('./pointCloudLayerView');
        //         dnLayerView = await buildDotNetPointCloudLayerView(jsObject, layerId, viewId);
        //     } catch (e) {
        //         throw e;
        //     }
        //     break;
        // case 'scene':
        //     try {
        //         let {buildDotNetSceneLayerView} = await import('./sceneLayerView');
        //         dnLayerView = await buildDotNetSceneLayerView(jsObject, layerId, viewId);
        //     } catch (e) {
        //         throw e;
        //     }
        //     break;
        // case 'stream':
        //     try {
        //         let {buildDotNetStreamLayerView} = await import('./streamLayerView');
        //         dnLayerView = await buildDotNetStreamLayerView(jsObject, layerId, viewId);
        //     } catch (e) {
        //         throw e;
        //     }
        //     break;
        // case 'media':
        //     try {
        //         let {buildDotNetMediaLayerView} = await import('./mediaLayerView');
        //         dnLayerView = await buildDotNetMediaLayerView(jsObject, layerId, viewId);
        //     } catch (e) {
        //         throw e;
        //     }
        //     break;
        case 'vector-tile':
            try {
                const {buildDotNetVectorTileLayerView} = await import('./vectorTileLayerView');
                dnLayerView = await buildDotNetVectorTileLayerView(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
            break;
        default:
            dnLayerView = await buildDefaultLayerView(jsObject, layerId, viewId);
            break;
    }

    // The typed builders return null for a layer view the view destroyed while their modules were importing.
    if (!hasValue(dnLayerView)) {
        return null;
    }

    dnLayerView.type = jsObject.layer.type;

    return dnLayerView;
}

async function buildDefaultLayerView(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const dnLayerView: any = {};
    if (hasValue(jsObject.spatialReferenceSupported)) {
        dnLayerView.spatialReferenceSupported = jsObject.spatialReferenceSupported;
    }
    if (hasValue(jsObject.suspended)) {
        dnLayerView.suspended = jsObject.suspended;
    }
    if (hasValue(jsObject.updating)) {
        dnLayerView.updating = jsObject.updating;
    }
    if (hasValue(jsObject.visibleAtCurrentScale)) {
        dnLayerView.visibleAtCurrentScale = jsObject.visibleAtCurrentScale;
    }
    if (hasValue(jsObject.visibleAtCurrentTimeExtent)) {
        dnLayerView.visibleAtCurrentTimeExtent = jsObject.visibleAtCurrentTimeExtent;
    }

    // resolveGeoBlazorId asks the owning view for an id only while its .NET reference is still registered.
    // A layer view read back during teardown (the `layerview-destroy` dispatcher builds one, and
    // unwindMapComponentRegistrations has already deleted dotNetRefs[viewId] by then) resolves to null
    // instead of calling invokeMethodAsync on a reference that is gone.
    if (!hasValue(layerId) && hasValue(jsObject.layer)) {
        layerId = await resolveGeoBlazorId(jsObject.layer, viewId);
    }

    dnLayerView.layerId = layerId;
    dnLayerView.type = jsObject.layer.type;

    // Mint a stable GeoBlazor id and register the JS refs, mirroring the generated per-type
    // builders. Without this, a layerview routed to the default path (any subtype without a
    // dedicated builder) has no id and is never registered, so the typed C# LayerView resolves
    // getJsComponent(Id) to null and every getter/query throws "Value cannot be null
    // (Parameter 'jsObjectReference')".
    const geoBlazorId = await resolveGeoBlazorId(jsObject, viewId);
    if (hasValue(geoBlazorId)) {
        dnLayerView.id = geoBlazorId;
    }

    if (hasValue(dnLayerView.id)) {
        if (!jsObjectRefs.hasOwnProperty(dnLayerView.id)) {
            jsObjectRefs[dnLayerView.id] = await buildJsLayerViewWrapper(jsObject);
        }
        arcGisObjectRefs[dnLayerView.id] ??= jsObject;
    }

    return dnLayerView;
}
export async function buildJsLayerViewWrapper(jsLayerView: any): Promise<any> {
    if (!hasValue(jsLayerView)) {
        return null;
    }

    const geoBlazorId = lookupGeoBlazorId(jsLayerView);
    if (hasValue(geoBlazorId) && jsObjectRefs.hasOwnProperty(geoBlazorId!)) {
        return jsObjectRefs[geoBlazorId!];
    }
    
    switch (jsLayerView.layer?.type) {
        case 'csv': {
            const {default: CSVLayerViewWrapper} = await import('./cSVLayerView');
            return new CSVLayerViewWrapper(jsLayerView);
        }
        case 'feature': {
            const {default: FeatureLayerViewWrapper} = await import('./featureLayerView');
            return new FeatureLayerViewWrapper(jsLayerView);
        }
        case 'geojson': {
            const {default: GeoJSONLayerViewWrapper} = await import('./geoJSONLayerView');
            return new GeoJSONLayerViewWrapper(jsLayerView);
        }
        case 'geo-rss': {
            const {default: GeoRSSLayerViewWrapper} = await import('./geoRSSLayerView');
            return new GeoRSSLayerViewWrapper(jsLayerView);
        }
        case 'graphics': {
            const {default: GraphicsLayerViewWrapper} = await import('./graphicsLayerView');
            return new GraphicsLayerViewWrapper(jsLayerView);
        }
        case 'imagery': {
            const {default: ImageryLayerViewWrapper} = await import('./imageryLayerView');
            return new ImageryLayerViewWrapper(jsLayerView);
        }
        case 'imagery-tile': {
            const {default: ImageryTileLayerViewWrapper} = await import('./imageryTileLayerView');
            return new ImageryTileLayerViewWrapper(jsLayerView);
        }
        case 'kml': {
            const {default: KMLLayerViewWrapper} = await import('./kMLLayerView');
            return new KMLLayerViewWrapper(jsLayerView);
        }
        case 'wfs': {
            const {default: WFSLayerViewWrapper} = await import('./wFSLayerView');
            return new WFSLayerViewWrapper(jsLayerView);
        }
        case 'ogc-feature': {
            try {
                const {default: OGCFeatureLayerViewWrapper} = await import('./oGCFeatureLayerView');
                return new OGCFeatureLayerViewWrapper(jsLayerView);
            } catch (e) {
                throw e;
            }
        }
        case 'catalog': {
            try {
                const {default: CatalogLayerViewWrapper} = await import('./catalogLayerView');
                return new CatalogLayerViewWrapper(jsLayerView);
            } catch (e) {
                throw e;
            }
        }
        case 'catalog-footprint': {
            try {
                const {default: CatalogFootprintLayerViewWrapper} = await import('./catalogFootprintLayerView');
                return new CatalogFootprintLayerViewWrapper(jsLayerView);
            } catch (e) {
                throw e;
            }
        }
        case 'catalog-dynamic-group': {
            try {
                const {default: CatalogDynamicGroupLayerViewWrapper} = await import('./catalogDynamicGroupLayerView');
                return new CatalogDynamicGroupLayerViewWrapper(jsLayerView);
            } catch (e) {
                throw e;
            }
        }
        case 'group': {
            try {
                const {default: GroupLayerViewWrapper} = await import('./groupLayerView');
                return new GroupLayerViewWrapper(jsLayerView);
            } catch (e) {
                throw e;
            }
        }
        // case 'point-cloud': {
        //     try {
        //         let {default: PointCloudLayerViewWrapper} = await import('./pointCloudLayerView');
        //         return new PointCloudLayerViewWrapper(jsLayerView);
        //     } catch (e) {
        //         throw e;
        //     }
        // }
        // case 'scene': {
        //     try {
        //         let {default: SceneLayerViewWrapper} = await import('./sceneLayerView');
        //         return new SceneLayerViewWrapper(jsLayerView);
        //     } catch (e) {
        //         throw e;
        //     }
        // }
        // case 'stream': {
        //     try {
        //         let {default: StreamLayerViewWrapper} = await import('./streamLayerView');
        //         return new StreamLayerViewWrapper(jsLayerView);
        //     } catch (e) {
        //         throw e;
        //     }
        // }
        // case 'media': {
        //     try {
        //         let {default: MediaLayerViewWrapper} = await import('./mediaLayerView');
        //         return new MediaLayerViewWrapper(jsLayerView);
        //     } catch (e) {
        //         throw e;
        //     }
        // }
        case 'vector-tile': {
            const {default: VectorTileLayerViewWrapper} = await import('./vectorTileLayerView');
            return new VectorTileLayerViewWrapper(jsLayerView);
        }
        // Add other cases as needed, following the same pattern as above.
        default:
            // just return the view object as is
            return jsLayerView;
    }
}
