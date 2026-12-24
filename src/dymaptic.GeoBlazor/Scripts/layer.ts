// override generated code in this file
import {
    arcGisObjectRefs,
    cancelledLayerBuilds,
    hasValue,
    removeCircularReferences,
    esriConfig,
    jsObjectRefs,
    layerBuildsInFlight,
    lookupGeoBlazorId,
    resolveGeoBlazorId,
} from './geoBlazor';

// One build per C# layer id at a time. A warm-up `Load` and an `AddLayer` can call this
// concurrently for the same layer, and because each build only registers its result after its
// module import resolves, both used to pass the registry check above, construct separate ArcGIS
// layers, and overwrite the same registry entry: the map kept the first layer while later
// lookups (removal included) found the second. Sharing the in-flight promise makes both callers
// receive and register the same layer. The maps live in `geoBlazor.ts` so `disposeMapComponent`
// can cancel a build for a disposed component.

export async function buildJsLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null,
): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    const buildId: string | null = hasValue(dotNetObject.id) ? dotNetObject.id! : null;

    if (buildId !== null) {
        if (arcGisObjectRefs.hasOwnProperty(buildId)) {
            return arcGisObjectRefs[buildId];
        }

        const inFlight = layerBuildsInFlight.get(buildId);
        if (inFlight !== undefined) {
            return await inFlight;
        }
    }

    const build = buildNewJsLayer(dotNetObject, layerId, viewId);

    if (buildId === null) {
        return await build;
    }

    layerBuildsInFlight.set(buildId, build);

    try {
        const result = await build;

        if (cancelledLayerBuilds.has(build)) {
            // disposeMapComponent ran while the module import was resolving. Generated builders
            // register the new object under the C# id before returning, so undo that registration
            // when it still belongs to this canceled build.
            if (hasValue(result) && arcGisObjectRefs[buildId] === result) {
                delete arcGisObjectRefs[buildId];
                delete jsObjectRefs[buildId];
            }
        }

        return result;
    } finally {
        if (layerBuildsInFlight.get(buildId) === build) {
            layerBuildsInFlight.delete(buildId);
        }
    }
}

async function buildNewJsLayer(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null,
): Promise<any> {
    if (hasValue(dotNetObject.excludeApiKey) && dotNetObject.excludeApiKey) {
        esriConfig.apiKey = null;
        // this will be re-added in GeoBlazor's `AuthenticationManager` on the next MapView.
    }

    const jsLayer = await buildJsLayerByType(dotNetObject, layerId, viewId);

    // Some layer types (e.g. GeoJSONLayer, FeatureLayer, TileLayer) omit `url` from their
    // generated constructor `properties` object, so the layer is created with no source. It then
    // fails to load (the ArcGIS client-side worker throws "Cannot read properties of null
    // (reading 'type')" while parsing the missing source, and the view raises
    // layerview-create-error). Re-apply `url` here, before the layer is added to the map and
    // loads, whenever it was not set during construction.
    if (
        hasValue(jsLayer) &&
        hasValue(dotNetObject.url) &&
        !hasValue((jsLayer as any).url)
    ) {
        (jsLayer as any).url = dotNetObject.url;
    }

    // Guarantee the built layer is registered under its C# Id, so the reverse lookup
    // (`lookupGeoBlazorId`) and future `arcGisObjectRefs[id]` reads resolve it -- even for the
    // `default`/unsupported dispatch path where `buildJsLayerByType` registers nothing. Typed
    // builders already register, so `??=` makes this a no-op for them.
    if (hasValue(jsLayer) && hasValue(dotNetObject.id)) {
        arcGisObjectRefs[dotNetObject.id!] ??= jsLayer;
    }

    return jsLayer;
}

async function buildJsLayerByType(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null,
): Promise<any> {
    switch (dotNetObject.type) {
        case 'base-tile':
            const { buildJsBaseTileLayer } = await import('./baseTileLayer');
            return await buildJsBaseTileLayer(dotNetObject, layerId, viewId);
        case 'csv':
            const { buildJsCSVLayer } = await import('./cSVLayer');
            return await buildJsCSVLayer(dotNetObject, layerId, viewId);
        case 'feature':
            const { buildJsFeatureLayer } = await import('./featureLayer');
            return await buildJsFeatureLayer(dotNetObject, layerId, viewId);
        case 'geojson':
            const { buildJsGeoJSONLayer } = await import('./geoJSONLayer');
            return await buildJsGeoJSONLayer(dotNetObject, layerId, viewId);
        case 'geo-rss':
            const { buildJsGeoRSSLayer } = await import('./geoRSSLayer');
            return await buildJsGeoRSSLayer(dotNetObject, layerId, viewId);
        case 'graphics':
            const { buildJsGraphicsLayer } = await import('./graphicsLayer');
            return await buildJsGraphicsLayer(dotNetObject, layerId, viewId);
        case 'imagery':
            const { buildJsImageryLayer } = await import('./imageryLayer');
            return await buildJsImageryLayer(dotNetObject, layerId, viewId);
        case 'imagery-tile':
            const { buildJsImageryTileLayer } = await import('./imageryTileLayer');
            return await buildJsImageryTileLayer(dotNetObject, layerId, viewId);
        case 'kml':
            const { buildJsKMLLayer } = await import('./kMLLayer');
            return await buildJsKMLLayer(dotNetObject, layerId, viewId);
        case 'map-image':
            const { buildJsMapImageLayer } = await import('./mapImageLayer');
            return await buildJsMapImageLayer(dotNetObject, layerId, viewId);
        case 'open-street-map':
            const { buildJsOpenStreetMapLayer } = await import('./openStreetMapLayer');
            return await buildJsOpenStreetMapLayer(
                dotNetObject,
                layerId,
                viewId,
            );
        case 'tile':
            const { buildJsTileLayer } = await import('./tileLayer');
            return await buildJsTileLayer(dotNetObject, layerId, viewId);
        case 'unknown':
            const { buildJsUnknownLayer } = await import('./unknownLayer');
            return await buildJsUnknownLayer(dotNetObject, layerId, viewId);
        case 'unsupported':
            const { buildJsUnsupportedLayer } = await import('./unsupportedLayer');
            return await buildJsUnsupportedLayer(dotNetObject, layerId, viewId);
        case 'vector-tile':
            const { buildJsVectorTileLayer } = await import('./vectorTileLayer');
            return await buildJsVectorTileLayer(dotNetObject, layerId, viewId);
        case 'wcs':
            const { buildJsWCSLayer } = await import('./wCSLayer');
            return await buildJsWCSLayer(dotNetObject, layerId, viewId);
        case 'web-tile':
            const { buildJsWebTileLayer } = await import('./webTileLayer');
            return await buildJsWebTileLayer(dotNetObject, layerId, viewId);
        case 'wfs':
            const { buildJsWFSLayer } = await import('./wFSLayer');
            return await buildJsWFSLayer(dotNetObject, layerId, viewId);
        case 'wms':
            const { buildJsWMSLayer } = await import('./wMSLayer');
            return await buildJsWMSLayer(dotNetObject, layerId, viewId);
        case 'wmts':
            const { buildJsWMTSLayer } = await import('./wMTSLayer');
            return await buildJsWMTSLayer(dotNetObject, layerId, viewId);
        case 'base-dynamic':
            try {
                const { buildJsBaseDynamicLayer } = await import('./baseDynamicLayer');
                return await buildJsBaseDynamicLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'base-elevation':
            try {
                const { buildJsBaseElevationLayer } = await import('./baseElevationLayer');
                return await buildJsBaseElevationLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'building-scene':
            try {
                const { buildJsBuildingSceneLayer } = await import('./buildingSceneLayer');
                return await buildJsBuildingSceneLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'catalog-dynamic-group':
            try {
                const { buildJsCatalogDynamicGroupLayer } = await import('./catalogDynamicGroupLayer');
                return await buildJsCatalogDynamicGroupLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'catalog-footprint':
            try {
                const { buildJsCatalogFootprintLayer } = await import('./catalogFootprintLayer');
                return await buildJsCatalogFootprintLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'catalog':
            try {
                const { buildJsCatalogLayer } = await import('./catalogLayer');
                return await buildJsCatalogLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'dimension':
            try {
                const { buildJsDimensionLayer } = await import('./dimensionLayer');
                return await buildJsDimensionLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'elevation':
            try {
                const { buildJsElevationLayer } = await import('./elevationLayer');
                return await buildJsElevationLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'group':
            try {
                const { buildJsGroupLayer } = await import('./groupLayer');
                return await buildJsGroupLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'integrated-mesh':
            try {
                const { buildJsIntegratedMeshLayer } = await import('./integratedMeshLayer');
                return await buildJsIntegratedMeshLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'integrated-mesh-3dtiles':
            try {
                const { buildJsIntegratedMesh3DTilesLayer } = await import('./integratedMesh3DTilesLayer');
                return await buildJsIntegratedMesh3DTilesLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'knowledge-graph-sublayer':
            try {
                const { buildJsKnowledgeGraphSublayer } = await import('./knowledgeGraphSublayer');
                return await buildJsKnowledgeGraphSublayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'knowledge-graph':
            try {
                const { buildJsKnowledgeGraphLayer } = await import('./knowledgeGraphLayer');
                return await buildJsKnowledgeGraphLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'line-of-sight':
            try {
                const { buildJsLineOfSightLayer } = await import('./lineOfSightLayer');
                return await buildJsLineOfSightLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'link-chart':
            try {
                const { buildJsLinkChartLayer } = await import('./linkChartLayer');
                return await buildJsLinkChartLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'map-notes':
            try {
                const { buildJsMapNotesLayer } = await import('./mapNotesLayer');
                return await buildJsMapNotesLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'media':
            try {
                const { buildJsMediaLayer } = await import('./mediaLayer');
                return await buildJsMediaLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'ogc-feature':
            try {
                const { buildJsOGCFeatureLayer } = await import('./oGCFeatureLayer');
                return await buildJsOGCFeatureLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'oriented-imagery':
            try {
                const { buildJsOrientedImageryLayer } = await import('./orientedImageryLayer');
                return await buildJsOrientedImageryLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'parquet':
            try {
                const { buildJsParquetLayer } = await import('./parquetLayer');
                return await buildJsParquetLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'point-cloud':
            try {
                const { buildJsPointCloudLayer } = await import('./pointCloudLayer');
                return await buildJsPointCloudLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'route':
            try {
                const { buildJsRouteLayer } = await import('./routeLayer');
                return await buildJsRouteLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'scene':
            try {
                const { buildJsSceneLayer } = await import('./sceneLayer');
                return await buildJsSceneLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'stream':
            try {
                const { buildJsStreamLayer } = await import('./streamLayer');
                return await buildJsStreamLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'subtype-group':
            try {
                const { buildJsSubtypeGroupLayer } = await import('./subtypeGroupLayer');
                return await buildJsSubtypeGroupLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'video':
            try {
                const { buildJsVideoLayer } = await import('./videoLayer');
                return await buildJsVideoLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'viewshed':
            try {
                const { buildJsViewshedLayer } = await import('./viewshedLayer');
                return await buildJsViewshedLayer(
                    dotNetObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'voxel':
            try {
                const { buildJsVoxelLayer } = await import('./voxelLayer');
                return await buildJsVoxelLayer(dotNetObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        default:
            const { id, dotNetComponentReference, ...sanitizedLayer } =
                dotNetObject;
            return sanitizedLayer;
    }
}

export async function buildDotNetLayer(
    jsObject: any,
    layerId: string | null,
    viewId: string | null,
): Promise<any> {
    if (!hasValue(jsObject)) {
        return null;
    }

    const dotNetLayer = await buildDotNetLayerByType(jsObject, layerId, viewId);

    // Guarantee every layer is registered in `arcGisObjectRefs` under a stable GeoBlazor Id and that
    // the returned DTO carries that same Id -- even for the `default`/unknown dispatch path, where the
    // per-type builder registers nothing (and `removeCircularReferences` may leave the raw ArcGIS
    // `layer.id` on the object). Routing this through `buildDotNetLayer` makes it the single choke-point
    // that satisfies the invariant: after `layerview-create`, every layer resolves in `arcGisObjectRefs`
    // under the same Id the C# `Layer` ends up with. Typed builders already resolve/register their Id,
    // so `lookupGeoBlazorId` finds it here and this is a no-op for them.
    if (hasValue(dotNetLayer)) {
        let geoBlazorId = lookupGeoBlazorId(jsObject);
        if (!hasValue(geoBlazorId) && hasValue(viewId)) {
            geoBlazorId = await resolveGeoBlazorId(jsObject, viewId);
            if (hasValue(geoBlazorId)) {
                arcGisObjectRefs[geoBlazorId!] ??= jsObject;
            }
        }
        if (hasValue(geoBlazorId)) {
            dotNetLayer.id = geoBlazorId!;
        }
    }

    return dotNetLayer;
}

async function buildDotNetLayerByType(
    jsObject: any,
    layerId: string | null,
    viewId: string | null,
): Promise<any> {
    switch (jsObject.type) {
        case 'base-tile':
            const { buildDotNetBaseTileLayer } = await import('./baseTileLayer');
            return await buildDotNetBaseTileLayer(jsObject, layerId, viewId);
        case 'csv':
            const { buildDotNetCSVLayer } = await import('./cSVLayer');
            return await buildDotNetCSVLayer(jsObject, layerId, viewId);
        case 'feature':
            const { buildDotNetFeatureLayer } = await import('./featureLayer');
            return await buildDotNetFeatureLayer(jsObject, layerId, viewId);
        case 'geojson':
            const { buildDotNetGeoJSONLayer } = await import('./geoJSONLayer');
            return await buildDotNetGeoJSONLayer(jsObject, layerId, viewId);
        case 'geo-rss':
            const { buildDotNetGeoRSSLayer } = await import('./geoRSSLayer');
            return await buildDotNetGeoRSSLayer(jsObject, layerId, viewId);
        case 'graphics':
            const { buildDotNetGraphicsLayer } = await import('./graphicsLayer');
            return await buildDotNetGraphicsLayer(jsObject, layerId, viewId);
        case 'imagery':
            const { buildDotNetImageryLayer } = await import('./imageryLayer');
            return await buildDotNetImageryLayer(jsObject, layerId, viewId);
        case 'imagery-tile':
            const { buildDotNetImageryTileLayer } = await import('./imageryTileLayer');
            return await buildDotNetImageryTileLayer(jsObject, layerId, viewId);
        case 'kml':
            const { buildDotNetKMLLayer } = await import('./kMLLayer');
            return await buildDotNetKMLLayer(jsObject, layerId, viewId);
        case 'map-image':
            const { buildDotNetMapImageLayer } = await import('./mapImageLayer');
            return await buildDotNetMapImageLayer(jsObject, layerId, viewId);
        case 'open-street-map':
            const { buildDotNetOpenStreetMapLayer } = await import('./openStreetMapLayer');
            return await buildDotNetOpenStreetMapLayer(
                jsObject,
                layerId,
                viewId,
            );
        case 'tile':
            const { buildDotNetTileLayer } = await import('./tileLayer');
            return await buildDotNetTileLayer(jsObject, layerId, viewId);
        case 'vector-tile':
            const { buildDotNetVectorTileLayer } = await import('./vectorTileLayer');
            return await buildDotNetVectorTileLayer(jsObject, layerId, viewId);
        case 'wcs':
            const { buildDotNetWCSLayer } = await import('./wCSLayer');
            return await buildDotNetWCSLayer(jsObject, layerId, viewId);
        case 'web-tile':
            const { buildDotNetWebTileLayer } = await import('./webTileLayer');
            return await buildDotNetWebTileLayer(jsObject, layerId, viewId);
        case 'wfs':
            const { buildDotNetWFSLayer } = await import('./wFSLayer');
            return await buildDotNetWFSLayer(jsObject, layerId, viewId);
        case 'wms':
            const { buildDotNetWMSLayer } = await import('./wMSLayer');
            return await buildDotNetWMSLayer(jsObject, layerId, viewId);
        case 'wmts':
            const { buildDotNetWMTSLayer } = await import('./wMTSLayer');
            return await buildDotNetWMTSLayer(jsObject, layerId, viewId);
        case 'unknown':
            const { buildDotNetUnknownLayer } = await import('./unknownLayer');
            return await buildDotNetUnknownLayer(jsObject, layerId, viewId);
        case 'unsupported':
            const { buildDotNetUnsupportedLayer } = await import('./unsupportedLayer');
            return await buildDotNetUnsupportedLayer(jsObject, layerId, viewId);
        case 'base-dynamic':
            try {
                const { buildDotNetBaseDynamicLayer } = await import('./baseDynamicLayer');
                return await buildDotNetBaseDynamicLayer(jsObject);
            } catch (e) {
                throw e;
            }
        case 'base-elevation':
            try {
                const { buildDotNetBaseElevationLayer } = await import('./baseElevationLayer');
                return await buildDotNetBaseElevationLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'building-scene':
            try {
                const { buildDotNetBuildingSceneLayer } = await import('./buildingSceneLayer');
                return await buildDotNetBuildingSceneLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'catalog-dynamic-group':
            try {
                const { buildDotNetCatalogDynamicGroupLayer } = await import('./catalogDynamicGroupLayer');
                return await buildDotNetCatalogDynamicGroupLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'catalog-footprint':
            try {
                const { buildDotNetCatalogFootprintLayer } = await import('./catalogFootprintLayer');
                return await buildDotNetCatalogFootprintLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'catalog':
            try {
                const { buildDotNetCatalogLayer } = await import('./catalogLayer');
                return await buildDotNetCatalogLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'dimension':
            try {
                const { buildDotNetDimensionLayer } = await import('./dimensionLayer');
                return await buildDotNetDimensionLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'elevation':
            try {
                const { buildDotNetElevationLayer } = await import('./elevationLayer');
                return await buildDotNetElevationLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'group':
            try {
                const { buildDotNetGroupLayer } = await import('./groupLayer');
                return await buildDotNetGroupLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'integrated-mesh':
            try {
                const { buildDotNetIntegratedMeshLayer } = await import('./integratedMeshLayer');
                return await buildDotNetIntegratedMeshLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'integrated-mesh-3dtiles':
            try {
                const { buildDotNetIntegratedMesh3DTilesLayer } = await import('./integratedMesh3DTilesLayer');
                return await buildDotNetIntegratedMesh3DTilesLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'knowledge-graph-sublayer':
            try {
                const { buildDotNetKnowledgeGraphSublayer } = await import('./knowledgeGraphSublayer');
                return await buildDotNetKnowledgeGraphSublayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'knowledge-graph':
            try {
                const { buildDotNetKnowledgeGraphLayer } = await import('./knowledgeGraphLayer');
                return await buildDotNetKnowledgeGraphLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'line-of-sight':
            try {
                const { buildDotNetLineOfSightLayer } = await import('./lineOfSightLayer');
                return await buildDotNetLineOfSightLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'link-chart':
            try {
                const { buildDotNetLinkChartLayer } = await import('./linkChartLayer');
                return await buildDotNetLinkChartLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'map-notes':
            try {
                const { buildDotNetMapNotesLayer } = await import('./mapNotesLayer');
                return await buildDotNetMapNotesLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'media':
            try {
                const { buildDotNetMediaLayer } = await import('./mediaLayer');
                return await buildDotNetMediaLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'ogc-feature':
            try {
                const { buildDotNetOGCFeatureLayer } = await import('./oGCFeatureLayer');
                return await buildDotNetOGCFeatureLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'oriented-imagery':
            try {
                const { buildDotNetOrientedImageryLayer } = await import('./orientedImageryLayer');
                return await buildDotNetOrientedImageryLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'parquet':
            try {
                const { buildDotNetParquetLayer } = await import('./parquetLayer');
                return await buildDotNetParquetLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'point-cloud':
            try {
                const { buildDotNetPointCloudLayer } = await import('./pointCloudLayer');
                return await buildDotNetPointCloudLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'route':
            try {
                const { buildDotNetRouteLayer } = await import('./routeLayer');
                return await buildDotNetRouteLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'scene':
            try {
                const { buildDotNetSceneLayer } = await import('./sceneLayer');
                return await buildDotNetSceneLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'stream':
            try {
                const { buildDotNetStreamLayer } = await import('./streamLayer');
                return await buildDotNetStreamLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'subtype-group':
            try {
                const { buildDotNetSubtypeGroupLayer } = await import('./subtypeGroupLayer');
                return await buildDotNetSubtypeGroupLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'viewshed':
            try {
                const { buildDotNetViewshedLayer } = await import('./viewshedLayer');
                return await buildDotNetViewshedLayer(
                    jsObject,
                    layerId,
                    viewId,
                );
            } catch (e) {
                throw e;
            }
        case 'video':
            try {
                const { buildDotNetVideoLayer } = await import('./videoLayer');
                return await buildDotNetVideoLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        case 'voxel':
            try {
                const { buildDotNetVoxelLayer } = await import('./voxelLayer');
                return await buildDotNetVoxelLayer(jsObject, layerId, viewId);
            } catch (e) {
                throw e;
            }
        default:
            return removeCircularReferences(jsObject);
    }
}

export async function buildJsLayerWrapper(jsLayer: any): Promise<any> {
    if (!hasValue(jsLayer)) {
        return null;
    }

    const geoBlazorId = lookupGeoBlazorId(jsLayer);
    if (hasValue(geoBlazorId) && jsObjectRefs.hasOwnProperty(geoBlazorId!)) {
        return jsObjectRefs[geoBlazorId!];
    }

    switch (jsLayer.type) {
        case 'csv':
            const { default: CSVLayerWrapper } = await import('./cSVLayer');
            return new CSVLayerWrapper(jsLayer);
        case 'feature':
            const { default: FeatureLayerWrapper } = await import('./featureLayer');
            return new FeatureLayerWrapper(jsLayer);
        case 'geojson':
            const { default: GeoJSONLayerWrapper } = await import('./geoJSONLayer');
            return new GeoJSONLayerWrapper(jsLayer);
        case 'geo-rss':
            const { default: GeoRSSLayerWrapper } = await import('./geoRSSLayer');
            return new GeoRSSLayerWrapper(jsLayer);
        case 'graphics':
            const { default: GraphicsLayerWrapper } = await import('./graphicsLayer');
            return new GraphicsLayerWrapper(jsLayer);
        case 'imagery':
            const { default: ImageryLayerWrapper } = await import('./imageryLayer');
            return new ImageryLayerWrapper(jsLayer);
        case 'imagery-tile':
            const { default: ImageryTileLayerWrapper } = await import('./imageryTileLayer');
            return new ImageryTileLayerWrapper(jsLayer);
        case 'kml':
            const { default: KMLLayerWrapper } = await import('./kMLLayer');
            return new KMLLayerWrapper(jsLayer);
        case 'map-image':
            const { default: MapImageLayerWrapper } = await import('./mapImageLayer');
            return new MapImageLayerWrapper(jsLayer);
        case 'open-street-map':
            const { default: OpenStreetMapLayerWrapper } = await import('./openStreetMapLayer');
            return new OpenStreetMapLayerWrapper(jsLayer);
        case 'tile':
            const { default: TileLayerWrapper } = await import('./tileLayer');
            return new TileLayerWrapper(jsLayer);
        case 'vector-tile':
            const { default: VectorTileLayerWrapper } = await import('./vectorTileLayer');
            return new VectorTileLayerWrapper(jsLayer);
        case 'wcs':
            const { default: WCSLayerWrapper } = await import('./wCSLayer');
            return new WCSLayerWrapper(jsLayer);
        case 'web-tile':
            const { default: WebTileLayerWrapper } = await import('./webTileLayer');
            return new WebTileLayerWrapper(jsLayer);
        case 'wfs':
            const { default: WFSLayerWrapper } = await import('./wFSLayer');
            return new WFSLayerWrapper(jsLayer);
        case 'wms':
            const { default: WMSLayerWrapper } = await import('./wMSLayer');
            return new WMSLayerWrapper(jsLayer);
        case 'wmts':
            const { default: WMTSLayerWrapper } = await import('./wMTSLayer');
            return new WMTSLayerWrapper(jsLayer);
        case 'unknown':
            const { default: UnknownLayerWrapper } = await import('./unknownLayer');
            return new UnknownLayerWrapper(jsLayer);
        case 'unsupported':
            const { default: UnsupportedLayerWrapper } = await import('./unsupportedLayer');
            return new UnsupportedLayerWrapper(jsLayer);
        case 'base-dynamic':
            // BaseDynamicLayer has no wrapper class; the layer is returned unwrapped.
            return jsLayer;
        case 'base-elevation':
            // BaseElevationLayer has no wrapper class; the layer is returned unwrapped.
            return jsLayer;
        case 'building-scene':
            try {
                const { default: BuildingSceneLayerWrapper } = await import('./buildingSceneLayer');
                return new BuildingSceneLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'catalog-dynamic-group':
            try {
                const { default: CatalogDynamicGroupLayerWrapper } = await import('./catalogDynamicGroupLayer');
                return new CatalogDynamicGroupLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'catalog-footprint':
            try {
                const { default: CatalogFootprintLayerWrapper } = await import('./catalogFootprintLayer');
                return new CatalogFootprintLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'catalog':
            try {
                const { default: CatalogLayerWrapper } = await import('./catalogLayer');
                return new CatalogLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'dimension':
            try {
                const { default: DimensionLayerWrapper } = await import('./dimensionLayer');
                return new DimensionLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'elevation':
            try {
                const { default: ElevationLayerWrapper } = await import('./elevationLayer');
                return new ElevationLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'group':
            try {
                const { default: GroupLayerWrapper } = await import('./groupLayer');
                return new GroupLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'integrated-mesh':
            try {
                const { default: IntegratedMeshLayerWrapper } = await import('./integratedMeshLayer');
                return new IntegratedMeshLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'integrated-mesh-3dtiles':
            try {
                const { default: IntegratedMesh3DTilesLayerWrapper } = await import('./integratedMesh3DTilesLayer');
                return new IntegratedMesh3DTilesLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'knowledge-graph-sublayer':
            try {
                const { default: KnowledgeGraphSublayerWrapper } = await import('./knowledgeGraphSublayer');
                return new KnowledgeGraphSublayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'knowledge-graph':
            try {
                const { default: KnowledgeGraphLayerWrapper } = await import('./knowledgeGraphLayer');
                return new KnowledgeGraphLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'line-of-sight':
            try {
                const { default: LineOfSightLayerWrapper } = await import('./lineOfSightLayer');
                return new LineOfSightLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'link-chart':
            try {
                const { default: LinkChartLayerWrapper } = await import('./linkChartLayer');
                return new LinkChartLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'map-notes':
            try {
                const { default: MapNotesLayerWrapper } = await import('./mapNotesLayer');
                return new MapNotesLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'media':
            try {
                const { default: MediaLayerWrapper } = await import('./mediaLayer');
                return new MediaLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'ogc-feature':
            try {
                const { default: OGCFeatureLayerWrapper } = await import('./oGCFeatureLayer');
                return new OGCFeatureLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'oriented-imagery':
            try {
                const { default: OrientedImageryLayerWrapper } = await import('./orientedImageryLayer');
                return new OrientedImageryLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'parquet':
            try {
                const { default: ParquetLayerWrapper } = await import('./parquetLayer');
                return new ParquetLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }

        case 'point-cloud':
            try {
                const { default: PointCloudLayerWrapper } = await import('./pointCloudLayer');
                return new PointCloudLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'route':
            try {
                const { default: RouteLayerWrapper } = await import('./routeLayer');
                return new RouteLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'scene':
            try {
                const { default: SceneLayerWrapper } = await import('./sceneLayer');
                return new SceneLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'stream':
            try {
                const { default: StreamLayerWrapper } = await import('./streamLayer');
                return new StreamLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'subtype-group':
            try {
                const { default: SubtypeGroupLayerWrapper } = await import('./subtypeGroupLayer');
                return new SubtypeGroupLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'video':
            try {
                const { default: VideoLayerWrapper } = await import('./videoLayer');
                return new VideoLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        case 'viewshed':
            try {
                const { default: ViewshedLayerWrapper } = await import('./viewshedLayer');
                return new ViewshedLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }

        case 'voxel':
            try {
                const { default: VoxelLayerWrapper } = await import('./voxelLayer');
                return new VoxelLayerWrapper(jsLayer);
            } catch (e) {
                throw e;
            }
        default:
            // return the layer itself
            return jsLayer;
    }
}
