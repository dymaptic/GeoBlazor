// override generated code in this file
import {arcGisObjectRefs, disposeMapComponent, hasValue, removeCircularReferences} from './geoBlazor';
// A static import, not import(): the module is already in this bundle, and a dynamic self-reference would make the
// bundler carve it into its own chunk and re-partition everything else with it.
import {loadMapComponent, widgetTagName} from './arcGisJsInterop';

export async function buildJsWidget(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (hasValue(dotNetObject.id) && arcGisObjectRefs.hasOwnProperty(dotNetObject.id!)) {
        return arcGisObjectRefs[dotNetObject.id!];
    }

    // Every case below builds a widget and assigns properties to its custom element, and each element's module is
    // lazy. Generated builders await their own element module, because they also call one another
    // directly; this await covers the hand-written builders in the dispatch, which do not.
    await loadMapComponent(widgetTagName(dotNetObject));

    switch (dotNetObject.type) {
        // region widget-dispatch (auto-generated)
        case 'area-measurement-2d':
            const {buildJsAreaMeasurement2DWidget} = await import('./areaMeasurement2DWidget');
            return await buildJsAreaMeasurement2DWidget(dotNetObject, layerId, viewId);
        case 'area-measurement-3d':
            const {buildJsAreaMeasurement3DWidget} = await import('./areaMeasurement3DWidget');
            return await buildJsAreaMeasurement3DWidget(dotNetObject, layerId, viewId);
        case 'attachments':
            const {buildJsAttachmentsWidget} = await import('./attachmentsWidget');
            return await buildJsAttachmentsWidget(dotNetObject, layerId, viewId);
        case 'basemap-gallery':
            const {buildJsBasemapGalleryWidget} = await import('./basemapGalleryWidget');
            return await buildJsBasemapGalleryWidget(dotNetObject, layerId, viewId);
        case 'basemap-gallery-item':
            const {buildJsBasemapGalleryItemWidget} = await import('./basemapGalleryItemWidget');
            return await buildJsBasemapGalleryItemWidget(dotNetObject, layerId, viewId);
        case 'basemap-layer-list':
            const {buildJsBasemapLayerListWidget} = await import('./basemapLayerListWidget');
            return await buildJsBasemapLayerListWidget(dotNetObject, layerId, viewId);
        case 'basemap-toggle':
            const {buildJsBasemapToggleWidget} = await import('./basemapToggleWidget');
            return await buildJsBasemapToggleWidget(dotNetObject, layerId, viewId);
        case 'binary-color-size-slider':
            const {buildJsBinaryColorSizeSliderWidget} = await import('./binaryColorSizeSliderWidget');
            return await buildJsBinaryColorSizeSliderWidget(dotNetObject, layerId, viewId);
        case 'bookmarks':
            const {buildJsBookmarksWidget} = await import('./bookmarksWidget');
            return await buildJsBookmarksWidget(dotNetObject, layerId, viewId);
        case 'building-explorer':
            const {buildJsBuildingExplorerWidget} = await import('./buildingExplorerWidget');
            return await buildJsBuildingExplorerWidget(dotNetObject, layerId, viewId);
        case 'card-view':
            const {buildJsCardViewWidget} = await import('./cardViewWidget');
            return await buildJsCardViewWidget(dotNetObject, layerId, viewId);
        case 'catalog-layer-list':
            const {buildJsCatalogLayerListWidget} = await import('./catalogLayerListWidget');
            return await buildJsCatalogLayerListWidget(dotNetObject, layerId, viewId);
        case 'classed-color-slider':
            const {buildJsClassedColorSliderWidget} = await import('./classedColorSliderWidget');
            return await buildJsClassedColorSliderWidget(dotNetObject, layerId, viewId);
        case 'classed-size-slider':
            const {buildJsClassedSizeSliderWidget} = await import('./classedSizeSliderWidget');
            return await buildJsClassedSizeSliderWidget(dotNetObject, layerId, viewId);
        case 'classic-view':
            const {buildJsClassicViewWidget} = await import('./classicViewWidget');
            return await buildJsClassicViewWidget(dotNetObject, layerId, viewId);
        case 'color-size-slider':
            const {buildJsColorSizeSliderWidget} = await import('./colorSizeSliderWidget');
            return await buildJsColorSizeSliderWidget(dotNetObject, layerId, viewId);
        case 'color-slider':
            const {buildJsColorSliderWidget} = await import('./colorSliderWidget');
            return await buildJsColorSliderWidget(dotNetObject, layerId, viewId);
        case 'compass':
            const {buildJsCompassWidget} = await import('./compassWidget');
            return await buildJsCompassWidget(dotNetObject, layerId, viewId);
        case 'coordinate-conversion':
            const {buildJsCoordinateConversionWidget} = await import('./coordinateConversionWidget');
            return await buildJsCoordinateConversionWidget(dotNetObject, layerId, viewId);
        case 'coordinate-conversion-next':
            const {buildJsCoordinateConversionNextWidget} = await import('./coordinateConversionNextWidget');
            return await buildJsCoordinateConversionNextWidget(dotNetObject, layerId, viewId);
        case 'daylight':
            const {buildJsDaylightWidget} = await import('./daylightWidget');
            return await buildJsDaylightWidget(dotNetObject, layerId, viewId);
        case 'direct-line-measurement-3d':
            const {buildJsDirectLineMeasurement3DWidget} = await import('./directLineMeasurement3DWidget');
            return await buildJsDirectLineMeasurement3DWidget(dotNetObject, layerId, viewId);
        case 'directional-pad':
            const {buildJsDirectionalPadWidget} = await import('./directionalPadWidget');
            return await buildJsDirectionalPadWidget(dotNetObject, layerId, viewId);
        case 'directions':
            const {buildJsDirectionsWidget} = await import('./directionsWidget');
            return await buildJsDirectionsWidget(dotNetObject, layerId, viewId);
        case 'distance-measurement-2d':
            const {buildJsDistanceMeasurement2DWidget} = await import('./distanceMeasurement2DWidget');
            return await buildJsDistanceMeasurement2DWidget(dotNetObject, layerId, viewId);
        case 'editor':
            const {buildJsEditorWidget} = await import('./editorWidget');
            return await buildJsEditorWidget(dotNetObject, layerId, viewId);
        case 'elevation-profile':
            const {buildJsElevationProfileWidget} = await import('./elevationProfileWidget');
            return await buildJsElevationProfileWidget(dotNetObject, layerId, viewId);
        case 'expand':
            const {buildJsExpandWidget} = await import('./expandWidget');
            return await buildJsExpandWidget(dotNetObject, layerId, viewId);
        case 'feature':
            const {buildJsFeatureWidget} = await import('./featureWidget');
            return await buildJsFeatureWidget(dotNetObject, layerId, viewId);
        case 'feature-form':
            const {buildJsFeatureFormWidget} = await import('./featureFormWidget');
            return await buildJsFeatureFormWidget(dotNetObject, layerId, viewId);
        case 'feature-next':
            const {buildJsFeatureNextWidget} = await import('./featureNextWidget');
            return await buildJsFeatureNextWidget(dotNetObject, layerId, viewId);
        case 'feature-table':
            const {buildJsFeatureTableWidget} = await import('./featureTableWidget');
            return await buildJsFeatureTableWidget(dotNetObject, layerId, viewId);
        case 'feature-templates':
            const {buildJsFeatureTemplatesWidget} = await import('./featureTemplatesWidget');
            return await buildJsFeatureTemplatesWidget(dotNetObject, layerId, viewId);
        case 'feature-templates-legacy':
            const {buildJsFeatureTemplatesLegacyWidget} = await import('./featureTemplatesLegacyWidget');
            return await buildJsFeatureTemplatesLegacyWidget(dotNetObject, layerId, viewId);
        case 'features':
            const {buildJsFeaturesWidget} = await import('./featuresWidget');
            return await buildJsFeaturesWidget(dotNetObject, layerId, viewId);
        case 'features-next':
            const {buildJsFeaturesNextWidget} = await import('./featuresNextWidget');
            return await buildJsFeaturesNextWidget(dotNetObject, layerId, viewId);
        case 'floor-filter':
            const {buildJsFloorFilterWidget} = await import('./floorFilterWidget');
            return await buildJsFloorFilterWidget(dotNetObject, layerId, viewId);
        case 'fullscreen':
            const {buildJsFullscreenWidget} = await import('./fullscreenWidget');
            return await buildJsFullscreenWidget(dotNetObject, layerId, viewId);
        case 'grid-controls':
            const {buildJsGridControlsWidget} = await import('./gridControlsWidget');
            return await buildJsGridControlsWidget(dotNetObject, layerId, viewId);
        case 'heatmap-slider':
            const {buildJsHeatmapSliderWidget} = await import('./heatmapSliderWidget');
            return await buildJsHeatmapSliderWidget(dotNetObject, layerId, viewId);
        case 'histogram':
            const {buildJsHistogramWidget} = await import('./histogramWidget');
            return await buildJsHistogramWidget(dotNetObject, layerId, viewId);
        case 'histogram-range-slider':
            const {buildJsHistogramRangeSliderWidget} = await import('./histogramRangeSliderWidget');
            return await buildJsHistogramRangeSliderWidget(dotNetObject, layerId, viewId);
        case 'home':
            const {buildJsHomeWidget} = await import('./homeWidget');
            return await buildJsHomeWidget(dotNetObject, layerId, viewId);
        case 'layer-list':
            const {buildJsLayerListWidget} = await import('./layerListWidget');
            return await buildJsLayerListWidget(dotNetObject, layerId, viewId);
        case 'layer-list-next':
            const {buildJsLayerListNextWidget} = await import('./layerListNextWidget');
            return await buildJsLayerListNextWidget(dotNetObject, layerId, viewId);
        case 'legend':
            const {buildJsLegendWidget} = await import('./legendWidget');
            return await buildJsLegendWidget(dotNetObject, layerId, viewId);
        case 'line-of-sight':
            const {buildJsLineOfSightWidget} = await import('./lineOfSightWidget');
            return await buildJsLineOfSightWidget(dotNetObject, layerId, viewId);
        case 'link-chart':
            const {buildJsLinkChartWidget} = await import('./linkChartWidget');
            return await buildJsLinkChartWidget(dotNetObject, layerId, viewId);
        case 'link-chart-layout-switcher':
            const {buildJsLinkChartLayoutSwitcherWidget} = await import('./linkChartLayoutSwitcherWidget');
            return await buildJsLinkChartLayoutSwitcherWidget(dotNetObject, layerId, viewId);
        case 'link-chart-nonspatial-visibility-toggle':
            const {buildJsLinkChartNonspatialVisibilityToggleWidget} = await import('./linkChartNonspatialVisibilityToggleWidget');
            return await buildJsLinkChartNonspatialVisibilityToggleWidget(dotNetObject, layerId, viewId);
        case 'list-item-panel':
            const {buildJsListItemPanelWidget} = await import('./listItemPanelWidget');
            return await buildJsListItemPanelWidget(dotNetObject, layerId, viewId);
        case 'locate':
            const {buildJsLocateWidget} = await import('./locateWidget');
            return await buildJsLocateWidget(dotNetObject, layerId, viewId);
        case 'measurement-content':
            const {buildJsMeasurementContentWidget} = await import('./measurementContentWidget');
            return await buildJsMeasurementContentWidget(dotNetObject, layerId, viewId);
        case 'navigation-toggle':
            const {buildJsNavigationToggleWidget} = await import('./navigationToggleWidget');
            return await buildJsNavigationToggleWidget(dotNetObject, layerId, viewId);
        case 'opacity-slider':
            const {buildJsOpacitySliderWidget} = await import('./opacitySliderWidget');
            return await buildJsOpacitySliderWidget(dotNetObject, layerId, viewId);
        case 'oriented-imagery-viewer':
            const {buildJsOrientedImageryViewerWidget} = await import('./orientedImageryViewerWidget');
            return await buildJsOrientedImageryViewerWidget(dotNetObject, layerId, viewId);
        case 'popup':
            const {buildJsPopupWidget} = await import('./popupWidget');
            return await buildJsPopupWidget(dotNetObject, layerId, viewId);
        case 'print':
            const {buildJsPrintWidget} = await import('./printWidget');
            return await buildJsPrintWidget(dotNetObject, layerId, viewId);
        case 'scale-bar':
            const {buildJsScaleBarWidget} = await import('./scaleBarWidget');
            return await buildJsScaleBarWidget(dotNetObject, layerId, viewId);
        case 'scale-range-slider':
            const {buildJsScaleRangeSliderWidget} = await import('./scaleRangeSliderWidget');
            return await buildJsScaleRangeSliderWidget(dotNetObject, layerId, viewId);
        case 'search':
            const {buildJsSearchWidget} = await import('./searchWidget');
            return await buildJsSearchWidget(dotNetObject, layerId, viewId);
        case 'search-result-renderer':
            const {buildJsSearchResultRendererWidget} = await import('./searchResultRendererWidget');
            return await buildJsSearchResultRendererWidget(dotNetObject, layerId, viewId);
        case 'shadow-cast':
            const {buildJsShadowCastWidget} = await import('./shadowCastWidget');
            return await buildJsShadowCastWidget(dotNetObject, layerId, viewId);
        case 'size-slider':
            const {buildJsSizeSliderWidget} = await import('./sizeSliderWidget');
            return await buildJsSizeSliderWidget(dotNetObject, layerId, viewId);
        case 'sketch':
            const {buildJsSketchWidget} = await import('./sketchWidget');
            return await buildJsSketchWidget(dotNetObject, layerId, viewId);
        case 'slice':
            const {buildJsSliceWidget} = await import('./sliceWidget');
            return await buildJsSliceWidget(dotNetObject, layerId, viewId);
        case 'slider':
            const {buildJsSliderWidget} = await import('./sliderWidget');
            return await buildJsSliderWidget(dotNetObject, layerId, viewId);
        case 'slider-scale-range':
            const {buildJsSliderScaleRangeWidget} = await import('./sliderScaleRangeWidget');
            return await buildJsSliderScaleRangeWidget(dotNetObject, layerId, viewId);
        case 'snapping-controls':
            const {buildJsSnappingControlsWidget} = await import('./snappingControlsWidget');
            return await buildJsSnappingControlsWidget(dotNetObject, layerId, viewId);
        case 'swipe':
            const {buildJsSwipeWidget} = await import('./swipeWidget');
            return await buildJsSwipeWidget(dotNetObject, layerId, viewId);
        case 'table-list':
            const {buildJsTableListWidget} = await import('./tableListWidget');
            return await buildJsTableListWidget(dotNetObject, layerId, viewId);
        case 'table-list-item-panel':
            const {buildJsTableListItemPanelWidget} = await import('./tableListItemPanelWidget');
            return await buildJsTableListItemPanelWidget(dotNetObject, layerId, viewId);
        case 'time-slider':
            const {buildJsTimeSliderWidget} = await import('./timeSliderWidget');
            return await buildJsTimeSliderWidget(dotNetObject, layerId, viewId);
        case 'time-zone-label':
            const {buildJsTimeZoneLabelWidget} = await import('./timeZoneLabelWidget');
            return await buildJsTimeZoneLabelWidget(dotNetObject, layerId, viewId);
        case 'track':
            const {buildJsTrackWidget} = await import('./trackWidget');
            return await buildJsTrackWidget(dotNetObject, layerId, viewId);
        case 'utility-network-associations':
            const {buildJsUtilityNetworkAssociationsWidget} = await import('./utilityNetworkAssociationsWidget');
            return await buildJsUtilityNetworkAssociationsWidget(dotNetObject, layerId, viewId);
        case 'utility-network-trace':
            const {buildJsUtilityNetworkTraceWidget} = await import('./utilityNetworkTraceWidget');
            return await buildJsUtilityNetworkTraceWidget(dotNetObject, layerId, viewId);
        case 'utility-network-trace-analysis':
            const {buildJsUtilityNetworkTraceAnalysisWidget} = await import('./utilityNetworkTraceAnalysisWidget');
            return await buildJsUtilityNetworkTraceAnalysisWidget(dotNetObject, layerId, viewId);
        case 'utility-network-validate-network-topology':
            const {buildJsUtilityNetworkValidateNetworkTopologyWidget} = await import('./utilityNetworkValidateNetworkTopologyWidget');
            return await buildJsUtilityNetworkValidateNetworkTopologyWidget(dotNetObject, layerId, viewId);
        case 'utility-network-validate-topology':
            const {buildJsUtilityNetworkValidateTopologyWidget} = await import('./utilityNetworkValidateTopologyWidget');
            return await buildJsUtilityNetworkValidateTopologyWidget(dotNetObject, layerId, viewId);
        case 'value-picker':
            const {buildJsValuePickerWidget} = await import('./valuePickerWidget');
            return await buildJsValuePickerWidget(dotNetObject, layerId, viewId);
        case 'value-picker-base-component':
            const {buildJsValuePickerBaseComponentWidget} = await import('./valuePickerBaseComponentWidget');
            return await buildJsValuePickerBaseComponentWidget(dotNetObject, layerId, viewId);
        case 'value-picker-legacy':
            const {buildJsValuePickerLegacyWidget} = await import('./valuePickerLegacyWidget');
            return await buildJsValuePickerLegacyWidget(dotNetObject, layerId, viewId);
        case 'version-management':
            const {buildJsVersionManagementWidget} = await import('./versionManagementWidget');
            return await buildJsVersionManagementWidget(dotNetObject, layerId, viewId);
        case 'version-management-service-item':
            const {buildJsVersionManagementServiceItemWidget} = await import('./versionManagementServiceItemWidget');
            return await buildJsVersionManagementServiceItemWidget(dotNetObject, layerId, viewId);
        case 'version-management-version-list':
            const {buildJsVersionManagementVersionListWidget} = await import('./versionManagementVersionListWidget');
            return await buildJsVersionManagementVersionListWidget(dotNetObject, layerId, viewId);
        case 'version-management-version-properties':
            const {buildJsVersionManagementVersionPropertiesWidget} = await import('./versionManagementVersionPropertiesWidget');
            return await buildJsVersionManagementVersionPropertiesWidget(dotNetObject, layerId, viewId);
        case 'video':
            const {buildJsVideoWidget} = await import('./videoWidget');
            return await buildJsVideoWidget(dotNetObject, layerId, viewId);
        case 'video-player':
            const {buildJsVideoPlayerWidget} = await import('./videoPlayerWidget');
            return await buildJsVideoPlayerWidget(dotNetObject, layerId, viewId);
        case 'volume-measurement':
            const {buildJsVolumeMeasurementWidget} = await import('./volumeMeasurementWidget');
            return await buildJsVolumeMeasurementWidget(dotNetObject, layerId, viewId);
        case 'weather':
            const {buildJsWeatherWidget} = await import('./weatherWidget');
            return await buildJsWeatherWidget(dotNetObject, layerId, viewId);
        case 'zoom':
            const {buildJsZoomWidget} = await import('./zoomWidget');
            return await buildJsZoomWidget(dotNetObject, layerId, viewId);
        // endregion widget-dispatch
        // An element-backed widget owns an <arcgis-*> element rather than an ArcGIS widget object, so its
        // properties have to be applied to that element. Falling through to `default` below hands back a plain
        // object instead, which silently drops every property that has no attribute to render into.
        default:
            const {id, dotNetComponentReference, ...sanitizedDotNetObject} = dotNetObject;
            return sanitizedDotNetObject;
    }
}

export async function buildDotNetWidget(jsObject: any): Promise<any> {
    return removeCircularReferences(jsObject);
}

export async function preloadWidgetTypes(widgets: any[], viewId: string): Promise<string[]> {
    const importedWidgets: string[] = [];
    for (const widget of widgets) {
        if (widget.type === 'expand' && hasValue(widget.widgetContent)) {
            // remove inner widget and load separately
            const { widgetContent, ...expandWidget } = widget;
            await buildJsWidget(expandWidget, widget.layerId, viewId);
            await buildJsWidget(widgetContent, widgetContent.layerId, viewId);
            continue;
        }
        const _ = await buildJsWidget(widget, widget.layerId, viewId);
        importedWidgets.push(widget.type);
        disposeMapComponent(widget.id, viewId);
    }
    
    return importedWidgets;
}
