# V4.7 Symbols Removed in GeoBlazor V5

Every public V4.7 symbol that has no V5 counterpart and no entry in the [migration guide](V5-Migration-Guide.md),
grouped by the V4.7 type that declared it. That's 3,522 symbols across 628 types, counted the way the guide's
"Removed symbols" table counts them: a property's getter and setter are two symbols, and the compiler-generated
members of a removed record type are covered by the type's own row. Names use V5 namespace spelling, so `dymaptic.GeoBlazor.Core.` and
`dymaptic.GeoBlazor.Pro.` are both written without the `dymaptic.GeoBlazor.` prefix. The "Why" column uses the
reasons from the guide's "Removed symbols" table. When a member name appears once, its getter, setter, and any
overloads are all gone. Where a type's symbols were removed for more than one reason, the number after each reason
counts its symbols.

| V4.7 type | Removed | Why |
|---|---|---|
| `Components.ActionBase` | `Active`, `ClassName`, `Disabled`, `GetActive`, `GetClassName`, `GetDisabled`, `SetActive`, `SetClassName`, `SetDisabled`, `ValidateRequiredGeneratedChildren` | ArcGIS 5.1 no longer declares it (12)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.ActionColumnConfig` | `ActionColumnDisabledFunctionDisabled`, `BoolDisabled`, `GetBoolDisabled`, `HasActionColumnDisabledFunctionDisabled`, `SetBoolDisabled` | ArcGIS 5.1 no longer declares it |
| `Components.ActiveLayerInfo` | `AddToLegendElements`, `AddToSublayerIds`, `RegisterGeneratedChildComponent`, `RemoveFromLegendElements`, `RemoveFromSublayerIds`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.AggregateField` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ArcGISImageServiceCapabilities` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ArcGISImageServiceCapabilitiesMensuration` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ArcGISImageServiceCapabilitiesOperations` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.AreaMeasurement2DViewModelMeasurement` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.AreaMeasurement2DViewModelMeasurementLabel` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.AuthoringInfoField` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.AuthoringInfoField1ClassBreakInfos` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Basemap` | `IsFulfilled`, `IsRejected`, `IsResolved`, `Layers`, `SetParametersAsync`, `When` | ArcGIS 5.1 no longer declares it (6)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.BasemapLayerListWidgetVisibleElements` | `BasemapLayerListWidgetVisibleElements` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.BookmarkOptionsScreenshotSettings` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.BookmarkOptionsScreenshotSettingsArea` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.BookmarksViewModel` | `ActiveBookmark`, `BookmarksViewModel`, `Capabilities`, `CreateBookmark`, `EditBookmark`, `GetActiveBookmark`, `GetCapabilities`, `SetCapabilities` | ArcGIS 5.1 no longer declares it (9)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.CSVLayerElevationInfo` | `CSVLayerElevationInfo`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.CSVLayerElevationInfoFeatureExpressionInfo` | `CSVLayerElevationInfoFeatureExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.CSVLayerView` | `HighlightOptions`, `RegisterGeneratedChildComponent`, `SetMaximumNumberOfFeaturesExceeded`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 deprecates it (2) |
| `Components.Capabilities` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.CatalogFootprintLayerElevationInfo` | `CatalogFootprintLayerElevationInfo`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.CatalogFootprintLayerElevationInfoFeatureExpressionInfo` | `CatalogFootprintLayerElevationInfoFeatureExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ColorRampElement` | `GetStringTitle`, `SetStringTitle`, `StringTitle` | ArcGIS 5.1 no longer declares it (4) |
| `Components.ColumnTableMenuConfig` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.CompassViewModel` | `CompassViewModel` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Constraints` | `Geometry`, `Lods`, `MaxScale`, `MaxZoom`, `MinScale`, `MinZoom`, `RegisterChildComponent`, `RotationEnabled`, `SnapToZoom`, `UnregisterChildComponent`, `ValidateRequiredChildren` | ArcGIS 5.1 no longer declares it (17)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Conversion` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ConversionFormat` | `AddToCoordinateSegments`, `ConversionFormat`, `ConversionInfo`, `CoordinateSegments`, `CurrentPattern`, `DefaultPattern`, `GetConversionInfo`, `GetCoordinateSegments`, `GetCurrentPattern`, `GetDefaultPattern`, `GetLabel`, `GetName`, `GetSpatialReference`, `GetViewModel`, `Label`, `Name`, `RegisterGeneratedChildComponent`, `RemoveFromCoordinateSegments`, `SetConversionInfo`, `SetCoordinateSegments`, `SetCurrentPattern`, `SetDefaultPattern`, `SetLabel`, `SetName`, `SetSpatialReference`, `SetViewModel`, `SpatialReference`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren`, `ViewModel` | ArcGIS 5.1 no longer declares it (34)<br>GeoBlazor-only member with no ArcGIS counterpart (5) |
| `Components.ConversionPosition` | `ConversionPosition`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.CreateTools` | `CreateTools` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.CustomOverlay` | `BuildRenderTree` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.DisplayFilterInfo` | `AddToFilters`, `RemoveFromFilters` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.DistanceMeasurement2DViewModelMeasurement` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.EditorViewModelFailures` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.EditorWidgetVisibleElements` | `EditorWidgetVisibleElements`, `RegisterChildComponent`, `RegisterGeneratedChildComponent`, `SketchTooltipControls`, `SnappingControlsElement`, `UnregisterChildComponent`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart (6)<br>ArcGIS 5.1 no longer declares it (4) |
| `Components.ElevationInfo` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ElevationSamplerDemResolution` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ExpandViewModel` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ExpressionInfo` | `ExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeatureEffect` | `AddToExcludedEffect`, `AddToIncludedEffect`, `RegisterGeneratedChildComponent`, `RemoveFromExcludedEffect`, `RemoveFromIncludedEffect`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeatureLayerBaseElevationInfo` | `FeatureLayerBaseElevationInfo`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeatureLayerBaseElevationInfoFeatureExpressionInfo` | `FeatureLayerBaseElevationInfoFeatureExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeatureLayerView` | `HighlightOptions`, `OnQueryFeaturesStreamCallback`, `RegisterGeneratedChildComponent`, `SetMaximumNumberOfFeaturesExceeded`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 deprecates it (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.FeatureServiceLayerInfo` | `ArcGISLayerId`, `GetArcGISLayerId`, `GetName`, `SetArcGISLayerId`, `SetName` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.FeatureTableViewModel` | `AddToRelatedTables`, `AddToRelationships`, `RemoveFromRelatedTables`, `RemoveFromRelationships` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeatureTemplatesViewModel` | `GetStringGroupBy`, `GroupByFunctionGroupBy`, `HasGroupByFunctionGroupBy`, `SetStringGroupBy`, `StringGroupBy` | ArcGIS 5.1 no longer declares it |
| `Components.FeatureTemplatesVisibleElements` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeatureViewModel` | `ElementReferenceContent`, `GetElementReferenceContent`, `GetPopupContentCollectionContent`, `GetStringContent`, `GetWidgetContent`, `PopupContentCollectionContent`, `StringContent`, `WidgetContent` | ArcGIS 5.1 no longer declares it |
| `Components.FeatureViewModelFormattedAttributes` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeatureVisibleElements` | `BoolContent`, `GetBoolContent`, `GetVisibleContentElementsContent`, `SetBoolContent`, `SetVisibleContentElementsContent`, `VisibleContentElementsContent` | ArcGIS 5.1 no longer declares it |
| `Components.FeaturesViewModel` | `ElementReferenceContent`, `GetElementReferenceContent`, `GetStringContent`, `GetWidgetContent`, `SetElementReferenceContent`, `SetStringContent`, `SetWidgetContent`, `StringContent`, `WidgetContent` | ArcGIS 5.1 no longer declares it |
| `Components.FeaturesViewModelFetchFeaturesScreenPoint` | `FeaturesViewModelFetchFeaturesScreenPoint` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FeaturesViewModelScreenPoint` | `FeaturesViewModelScreenPoint` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FieldInfo` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FieldOrder` | `FieldOrder` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FormElement` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FormInput` | `FormInput` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.FormTemplate` | `GetFieldsUsed` | ArcGIS 5.1 no longer declares it |
| `Components.FormTemplateExpressionInfo` | `FormTemplateExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.GeoJSONLayerElevationInfo` | `GeoJSONLayerElevationInfo`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.GeoJSONLayerElevationInfoFeatureExpressionInfo` | `GeoJSONLayerElevationInfoFeatureExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.GeoJSONLayerView` | `HighlightOptions`, `RegisterGeneratedChildComponent`, `SetMaximumNumberOfFeaturesExceeded`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 deprecates it (2) |
| `Components.Geometries.PolyLine` | `PolyLine` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Geometries.Polygon` | `Centroid`, `GetCentroid` | ArcGIS 5.1 deprecates it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Graphic` | `RegisterChildComponent`, `UnregisterChildComponent`, `ValidateRequiredChildren` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.GraphicsLayerElevationInfo` | `GraphicsLayerElevationInfo`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.GraphicsLayerElevationInfoFeatureExpressionInfo` | `GraphicsLayerElevationInfoFeatureExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.GraphicsLayerView` | `HighlightOptions` | ArcGIS 5.1 deprecates it |
| `Components.Ground` | `IsFulfilled`, `IsRejected`, `IsResolved`, `OnJsCallback`, `OnJsErrback`, `When` | ArcGIS 5.1 no longer declares it |
| `Components.GroundNavigationConstraint` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.HeatmapRampElement` | `GetStringTitle`, `SetStringTitle`, `StringTitle` | ArcGIS 5.1 no longer declares it (4) |
| `Components.HomeViewModel` | `HomeViewModel` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.ImageryLayerView` | `HighlightOptions`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 deprecates it (2) |
| `Components.KMLLayerViewMapImage` | `GetKMLLayerViewMapImageId`, `KMLLayerViewMapImage`, `KMLLayerViewMapImageId`, `SetKMLLayerViewMapImageId` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Label` | `Label`, `OnAfterRenderAsync` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.LayerListCatalogOptionsVisibleElements` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.LayerListKnowledgeGraphOptionsVisibleElements` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.LayerSearchSource` | `GetLayerFromJs` | ArcGIS 5.1 no longer declares it |
| `Components.LayerView` | `When` | ArcGIS 5.1 no longer declares it |
| `Components.Layers.BaseTileLayer` | `OnJsRefresh` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.BingMapsLayer` | `BingLogo`, `Copyright`, `Culture`, `GetBingLogo`, `GetCopyright`, `GetCulture`, `GetRegion`, `GetStyle`, `HasAttributionData`, `Key`, `Region`, `SetCulture`, `SetKey`, `SetPersistenceEnabled`, `SetRegion`, `SetStyle`, `Style` | ArcGIS 5.1 no longer declares it (22)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Layers.CSVLayer` | `RegisterChildComponent`, `UnregisterChildComponent`, `ValidateRequiredChildren` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.Layers.CatalogLayer` | `ApplyEdits`, `HasRefreshListener`, `OnJsRefresh`, `OnRefresh`, `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart (5)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.Layers.ElevationLayer` | `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.FeatureLayer` | `OnQueryFeaturesStreamCallback`, `OnQueryRelatedFeaturesStreamCallback`, `RegisterChildComponent`, `SetPersistenceEnabled`, `UnregisterChildComponent` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 no longer declares it (2) |
| `Components.Layers.GeoJSONLayer` | `ActiveQueries`, `OnQueryFeaturesStreamCallback`, `RegisterChildComponent`, `SetPersistenceEnabled`, `UnregisterChildComponent`, `ValidateRequiredChildren` | ArcGIS 5.1 no longer declares it (3)<br>GeoBlazor-only member with no ArcGIS counterpart (3) |
| `Components.Layers.GeoRSSLayer` | `HasRefreshListener`, `OnJsRefresh`, `OnRefresh`, `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.GraphicsLayer` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.GroupLayer` | `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.ImageryLayer` | `RegisterChildComponent`, `SetPersistenceEnabled`, `UnregisterChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.ImageryTileLayer` | `GetStringSource`, `SetPersistenceEnabled`, `SetStringSource`, `StringSource`, `ValidateRequiredChildren` | ArcGIS 5.1 no longer declares it (5)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Layers.KMLLayer` | `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.Layer` | `HasCreateErrorListener`, `HasCreateListener`, `HasDestroyListener`, `OnCreate`, `OnCreateError`, `OnJsCreate`, `OnJsCreateError`, `RegisterChildComponent`, `UnregisterChildComponent`, `ValidateRequiredChildren` | ArcGIS 5.1 no longer declares it (7)<br>GeoBlazor-only member with no ArcGIS counterpart (5) |
| `Components.Layers.MapImageLayer` | `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.OGCFeatureLayer` | `OnJsRefresh`, `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.ProGeoJSONLayer` | `ProGeoJSONLayer` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.ProGeoJSONLayerException` | `ProGeoJSONLayerException` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.ProLayer` | `LicenseValidator`, `ShouldRender` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Layers.Sublayer` | `IsFulfilled`, `IsRejected`, `IsResolved`, `ValidateRequiredChildren`, `When` | ArcGIS 5.1 no longer declares it |
| `Components.Layers.TileLayer` | `AddToTileServers`, `RemoveFromTileServers`, `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.VectorTileLayer` | `RegisterChildComponent`, `SetPersistenceEnabled`, `UnregisterChildComponent`, `ValidateRequiredChildren` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.Layers.WCSLayer` | `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.WFSLayer` | `GetTrackInfo`, `HasRefreshListener`, `OnJsRefresh`, `OnRefresh`, `SetPersistenceEnabled`, `SetTrackInfo`, `TrackInfo` | GeoBlazor-only member with no ArcGIS counterpart (5)<br>ArcGIS 5.1 no longer declares it (4) |
| `Components.Layers.WMSLayer` | `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.WMTSLayer` | `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Layers.WebTileLayer` | `OnJsRefresh`, `SetPersistenceEnabled` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.LegendViewModelLayerInfo` | `LegendViewModelLayerInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.LegendViewModelLayerInfos` | `LegendViewModelLayerInfos` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.LocateViewModel` | `GetError`, `GetGoToLocationEnabled`, `GetPopupEnabled`, `GetStringError`, `GoToLocationEnabled`, `HasLocateErrorListener`, `HasLocateListener`, `LocateViewModel`, `OnJsLocate`, `OnJsLocateError`, `OnLocate`, `OnLocateError`, `PopupEnabled`, `SetError`, `SetGoToLocationEnabled`, `SetPopupEnabled`, `SetStringError`, `StringError` | ArcGIS 5.1 no longer declares it (15)<br>GeoBlazor-only member with no ArcGIS counterpart (9) |
| `Components.MapComponent` | `BuildRenderTree`, `JsModule` | ArcGIS 5.1 no longer declares it (1)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.MapComponentSerializationRecord` | `MapComponentSerializationRecord` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.MeshTexture` | `GetObjectData`, `GetSeparableWrapModesWrap`, `GetStringWrap`, `ObjectData`, `SeparableWrapModesWrap`, `SetObjectData`, `SetStringWrap`, `StringWrap` | ArcGIS 5.1 no longer declares it |
| `Components.MeshVertexAttributes` | `AddToPosition`, `RemoveFromPosition` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.NetworkService` | `Library` | ArcGIS 5.1 no longer declares it |
| `Components.OGCFeatureLayerElevationInfo` | `OGCFeatureLayerElevationInfo`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.OGCFeatureLayerElevationInfoFeatureExpressionInfo` | `OGCFeatureLayerElevationInfoFeatureExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.OGCFeatureLayerView` | `HighlightOptions`, `RegisterGeneratedChildComponent`, `SetMaximumNumberOfFeaturesExceeded`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 deprecates it (2) |
| `Components.OpacityRampElement` | `GetStringTitle`, `SetStringTitle`, `StringTitle` | ArcGIS 5.1 no longer declares it (4) |
| `Components.Orientation` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.PieChartGenerator` | `Library` | ArcGIS 5.1 no longer declares it |
| `Components.PixelBlockStatistics` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Popups.AttachmentsPopupContent` | `AttachmentsPopupContent`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Popups.CustomPopupContent` | `BuildRenderTree`, `CreatorFunction`, `CustomPopupContent`, `HasContentCreatorFunction`, `HasDestroyerFunction`, `OnJsPopupTemplateContentCreator`, `WidgetContent` | ArcGIS 5.1 no longer declares it (7)<br>GeoBlazor-only member with no ArcGIS counterpart (3) |
| `Components.Popups.ExpressionPopupContent` | `ExpressionPopupContent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Popups.FieldsPopupContent` | `FieldsPopupContent`, `RegisterChildComponent`, `RegisterGeneratedChildComponent`, `UnregisterChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Popups.MediaPopupContent` | `MediaPopupContent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Popups.PopupContent` | `Type` | ArcGIS 5.1 no longer declares it |
| `Components.Popups.PopupDockOptions` | `BoolBreakpoint`, `GetPopupDockOptionsBreakpoint`, `PopupDockOptionsBreakpoint`, `SetPopupDockOptionsBreakpoint` | ArcGIS 5.1 no longer declares it |
| `Components.Popups.PopupTemplate` | `ContentFunction`, `GetStringTitle`, `GetTaskCollectionTitle`, `SetStringTitle`, `SetTaskCollectionTitle`, `StringTitle`, `TaskCollectionTitle`, `ValidateRequiredChildren` | ArcGIS 5.1 no longer declares it |
| `Components.Popups.PopupTemplateGenerator` | `Library` | ArcGIS 5.1 no longer declares it |
| `Components.Popups.RelationshipPopupContent` | `RelationshipPopupContent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Popups.TextPopupContent` | `TextPopupContent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Portal` | `IsFulfilled`, `IsRejected`, `IsResolved`, `When` | ArcGIS 5.1 no longer declares it |
| `Components.PortalFeaturedGroups` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.PortalItem` | `FetchData`, `IsFulfilled`, `IsRejected`, `IsResolved`, `When` | ArcGIS 5.1 no longer declares it |
| `Components.Position` | `Position`, `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.PrintViewModel` | `GetPortalTemplateIds`, `GetStringAllowedFormats`, `GetStringAllowedLayouts`, `GetStringCollectionAllowedFormats`, `GetStringCollectionAllowedLayouts`, `PortalTemplateIds`, `SetStringAllowedFormats`, `SetStringAllowedLayouts`, `SetStringCollectionAllowedFormats`, `SetStringCollectionAllowedLayouts`, `StringAllowedFormats`, `StringAllowedLayouts`, `StringCollectionAllowedFormats`, `StringCollectionAllowedLayouts` | ArcGIS 5.1 no longer declares it (16)<br>ArcGIS 5.1 deprecates it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.PrintViewModelTemplatesInfo` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.PrintViewModelTemplatesInfoFormat` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.PrintViewModelTemplatesInfoLayout` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Renderers.SimpleRenderer` | `RegisterChildComponent`, `UnregisterChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Renderers.UniqueValueRendererLegendOptions` | `UniqueValueRendererLegendOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.RouteService` | `JsGraphicsStreamCallback`, `Library` | ArcGIS 5.1 no longer declares it |
| `Components.SceneLayerElevationInfo` | `SceneLayerElevationInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.SearchSource` | `GetResultsHandler`, `GetSuggestionsHandler` | ArcGIS 5.1 no longer declares it |
| `Components.SearchViewModel` | `BoolIncludeDefaultSources`, `GetBoolIncludeDefaultSources`, `GetTaskCollectionIncludeDefaultSources`, `SetBoolIncludeDefaultSources`, `SetTaskCollectionIncludeDefaultSources`, `TaskCollectionIncludeDefaultSources` | ArcGIS 5.1 no longer declares it |
| `Components.SelectionTools` | `LassoSelection`, `RectangleSelection`, `SelectionTools` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.SizeRampElement` | `ClusterTitle`, `GetClusterTitle`, `GetRampTitle`, `GetStringTitle`, `RampTitle`, `SetClusterTitle`, `SetRampTitle`, `SetStringTitle`, `StringTitle` | ArcGIS 5.1 no longer declares it (12) |
| `Components.SketchWidgetVisibleElements` | `RegisterChildComponent`, `SketchWidgetVisibleElements`, `UnregisterChildComponent`, `ValidateRequiredChildren` | GeoBlazor-only member with no ArcGIS counterpart (4)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.SliderViewModel` | `AddToValues`, `DefaultInputFormatFunction`, `DefaultInputParseFunction`, `DefaultLabelFormatFunction`, `EffectiveMax`, `EffectiveMin`, `GetBoundsForValueAtIndex`, `GetEffectiveMax`, `GetEffectiveMin`, `GetLabels`, `GetMax`, `GetMin`, `GetPrecision`, `GetState`, `GetThumbsConstrained`, `GetValues`, `HasInputFormatFunction`, `HasInputParseFunction`, `HasLabelFormatFunction`, `InputFormatFunction`, `InputParseFunction`, `LabelFormatFunction`, `Labels`, `Max`, `Min`, `Precision`, `RemoveFromValues`, `SetEffectiveMax`, `SetEffectiveMin`, `SetMax`, `SetMin`, `SetPrecision`, `SetThumbsConstrained`, `SetValue`, `SetValues`, `State`, `ThumbsConstrained`, `ToPrecision`, `Values` | ArcGIS 5.1 no longer declares it |
| `Components.SnappingControlsElements` | `SnappingControlsElements` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.SnappingControlsElementsGridControlsElements` | `SnappingControlsElementsGridControlsElements` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.SnappingOptions` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.SubtypeSublayer` | `IsFulfilled`, `IsRejected`, `IsResolved`, `When` | ArcGIS 5.1 no longer declares it |
| `Components.SupportingWidgetDefaults` | `Attachments`, `FeatureForm`, `GetAttachments`, `GetFeatureForm`, `RegisterChildComponent`, `SetAttachments`, `SetFeatureForm`, `UnregisterChildComponent`, `ValidateRequiredChildren` | GeoBlazor-only member with no ArcGIS counterpart (6)<br>ArcGIS 5.1 deprecates it (4)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.Symbols.PictureFillSymbol` | `XScale`, `YScale` | ArcGIS 5.1 no longer declares it |
| `Components.Symbols.SearchViewModelDefaultSymbols` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Symbols.SymbolTableElement` | `DotDensityTitle`, `GetDotDensityTitle`, `GetRendererTitle`, `GetStringTitle`, `RendererTitle`, `SetDotDensityTitle`, `SetRendererTitle`, `SetStringTitle`, `StringTitle` | ArcGIS 5.1 no longer declares it (12) |
| `Components.TableMenuItemConfig` | `BoolHidden`, `GetBoolHidden`, `GetIconClass`, `HasTableMenuItemConfigHiddenFunctionHidden`, `IconClass`, `SetBoolHidden`, `SetIconClass`, `TableMenuItemConfigHiddenFunctionHidden` | ArcGIS 5.1 no longer declares it (7)<br>ArcGIS 5.1 deprecates it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.TileInfo` | `AddToLods`, `AddToSize`, `RegisterChildComponent`, `RegisterGeneratedChildComponent`, `RemoveFromLods`, `RemoveFromSize`, `UnregisterChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.TimeInfo` | `AddToStops`, `RegisterGeneratedChildComponent`, `RemoveFromStops`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.TimeSliderAction` | `TimeSliderAction` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.TrackInfo` | `AddToFields`, `RegisterGeneratedChildComponent`, `RemoveFromFields`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.TrackPartInfo` | `AddToLabelingInfo`, `RegisterGeneratedChildComponent`, `RemoveFromLabelingInfo`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.TrackViewModel` | `GetPositionFilterFunction`, `HasTrackListener`, `OnJsTrack`, `OnTrack`, `OnTrackError`, `SetPositionFilterFunction`, `TrackViewModel` | ArcGIS 5.1 no longer declares it (5)<br>GeoBlazor-only member with no ArcGIS counterpart (5) |
| `Components.UniqueValueInfo` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Views.MapView` | `BuildMapView`, `BuildRenderTree`, `ClearGraphics`, `ExcludeApiKey`, `FindPlaces`, `GetActiveEventHandlers`, `GetSpatialReference`, `HighlightOptions`, `IsMaui`, `IsServer`, `IsWebAssembly`, `OnHitTestStreamCallback`, `OnJavascriptBlur`, `OnJavascriptClick`, `OnJavascriptDoubleClick`, `OnJavascriptDrag`, `OnJavascriptFocus`, `OnJavascriptHitTestResult`, `OnJavascriptHold`, `OnJavascriptImmediateClick`, `OnJavascriptImmediateDoubleClick`, `OnJavascriptKeyDown`, `OnJavascriptKeyUp`, `OnJavascriptLayerCreateChunk`, `OnJavascriptLayerViewCreate`, `OnJavascriptLayerViewCreateChunk`, `OnJavascriptLayerViewCreateComplete`, `OnJavascriptLayerViewCreateError`, `OnJavascriptLayerViewDestroy`, `OnJavascriptMouseWheel`, `OnJavascriptPointerDown`, `OnJavascriptPointerEnter`, `OnJavascriptPointerLeave`, `OnJavascriptPointerMove`, `OnJavascriptPointerUp`, `OnJavascriptResize`, `OnParametersSet`, `OnResize`, `ProViewJsModule`, `QueryFeatures`, `RemoveGraphic`, `RemoveGraphics`, `RemoveLayer`, `RemoveWidget`, `SetBackgroundColor`, `SetHighlightOptions`, `SetHighlights`, `SetSpatialReference`, `ShouldRender`, `ShowPopup`, `ShowPopupWithGraphic`, `SolveServiceArea`, `Widgets` | ArcGIS 5.1 no longer declares it (47)<br>GeoBlazor-only member with no ArcGIS counterpart (8) |
| `Components.Views.SceneView` | `BuildMapView` | ArcGIS 5.1 no longer declares it |
| `Components.VisibleElements` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.VisibleElementsColumnMenuItems` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.VisibleElementsMenuItems` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.VisibleElementsSnappingControlsElements` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.VisibleElementsSnappingControlsElementsGridControlsElements` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.WFSLayerElevationInfo` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `WFSLayerElevationInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.WFSLayerElevationInfoFeatureExpressionInfo` | `WFSLayerElevationInfoFeatureExpressionInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.WFSLayerView` | `HighlightOptions`, `RegisterGeneratedChildComponent`, `SetMaximumNumberOfFeaturesExceeded`, `UnregisterGeneratedChildComponent` | GeoBlazor-only member with no ArcGIS counterpart (3)<br>ArcGIS 5.1 deprecates it (2) |
| `Components.WebMap` | `AddToBookmarks`, `GetApplicationProperties`, `GetAuthoringApp`, `GetAuthoringAppVersion`, `GetBookmarks`, `GetFloorInfo`, `GetInitialViewProperties`, `GetLoadError`, `GetLoadStatus`, `GetLoaded`, `GetPortalItem`, `GetThumbnailUrl`, `GetWidgets`, `RegisterChildComponent`, `RemoveFromBookmarks`, `SetApplicationProperties`, `SetAuthoringApp`, `SetAuthoringAppVersion`, `SetBookmarks`, `SetFloorInfo`, `SetInitialViewProperties`, `SetPortalItem`, `SetThumbnailUrl`, `SetWidgets`, `UnregisterChildComponent`, `ValidateRequiredChildren` | GeoBlazor-only member with no ArcGIS counterpart (25)<br>ArcGIS 5.1 no longer declares it (1) |
| `Components.WebMapFloorFilter` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.WebMapWidgets` | `RegisterGeneratedChildComponent`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.WebScene` | `GetClippingArea`, `SetClippingArea` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.WebSceneWidgets` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.AttachmentsCapabilitiesOperation` | `AttachmentsCapabilitiesOperation` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.AttachmentsWidget` | `GetVisibleElements`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 deprecates it (4) |
| `Components.Widgets.BasemapGalleryWidget` | `RegisterChildComponent`, `Title`, `UnregisterChildComponent` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.BasemapLayerListWidget` | `EditingEnabled`, `GetVisibleElements`, `MultipleSelectionEnabled`, `OnBaseListItemCreated`, `OnJsBaseFilterPredicate`, `OnJsReferenceFilterPredicate`, `OnReferenceListItemCreated`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 no longer declares it (10)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.BasemapToggleWidget` | `GetVisibleElements`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 no longer declares it |
| `Components.Widgets.BookmarksWidget` | `EditingEnabled`, `GetViewModel`, `GetVisibleElements`, `RegisterChildComponent`, `SetViewModel`, `SetVisibleElements`, `UnregisterChildComponent`, `ViewModel`, `VisibleElements` | ArcGIS 5.1 no longer declares it (10)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.CatalogLayerListWidget` | `GetVisibleElements`, `OnJsFilterPredicate`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Widgets.CompassWidget` | `GetViewModel`, `RegisterGeneratedChildComponent`, `SetViewModel`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren`, `ViewModel` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (3) |
| `Components.Widgets.CoordinateConversionWidget` | `GetVisibleElements`, `RegisterChildComponent`, `SetVisibleElements`, `UnregisterChildComponent`, `ValidateRequiredChildren`, `VisibleElements` | ArcGIS 5.1 no longer declares it (5)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.EditorWidget` | `GetVisibleElements`, `RegisterChildComponent`, `SetVisibleElements`, `StartCreateFeaturesWorkflowAtFeatureEdit`, `UnregisterChildComponent`, `ValidateRequiredChildren`, `VisibleElements` | ArcGIS 5.1 no longer declares it (6)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.ExpandWidget` | `HtmlContent`, `WidgetContent` | ArcGIS 5.1 no longer declares it |
| `Components.Widgets.FeatureFormWidget` | `EventRateLimitInMilliseconds`, `GetVisibleElements`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 no longer declares it |
| `Components.Widgets.FeatureTableWidget` | `BuildRenderTree`, `GetHideMenuItemsToggleColumns`, `GetTableDisabled`, `HideMenuItemsToggleColumns`, `SetHideMenuItemsToggleColumns`, `SetTableDisabled`, `TableDisabled` | GeoBlazor-only member with no ArcGIS counterpart (5)<br>ArcGIS 5.1 deprecates it (4) |
| `Components.Widgets.FeatureTemplateSelectEvent` | `FeatureTemplateSelectEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.FeatureTemplatesWidget` | `FilterFunction`, `GetHeadingLevel`, `GetSelectionMode`, `GetStringGroupBy`, `GetVisibleElements`, `GroupByFunctionGroupBy`, `HasFilterFunction`, `HasGroupByFunctionGroupBy`, `HasSelectListener`, `HeadingLevel`, `LayerIds`, `OnJsSelect`, `OnSelect`, `Select`, `SelectionMode`, `SetHeadingLevel`, `SetSelectionMode`, `SetStringGroupBy`, `SetVisibleElements`, `StringGroupBy`, `VisibleElements` | ArcGIS 5.1 no longer declares it (26)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Widgets.FeatureWidget` | `GetTitle`, `GetViewModel`, `GetVisibleElements`, `SetViewModel`, `SetVisibleElements`, `Title`, `ViewModel`, `VisibleElements` | ArcGIS 5.1 no longer declares it (7)<br>ArcGIS 5.1 deprecates it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.GraphicsLegendWidget` | `BuildRenderTree` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.HomeWidget` | `GetUiStrings`, `GetViewModel`, `SetUiStrings`, `SetViewModel`, `UiStrings`, `ViewModel` | ArcGIS 5.1 no longer declares it |
| `Components.Widgets.LayerListWidget` | `GetVisibleElements`, `OnJsFilterPredicate`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Widgets.LegendWidget` | `GetStringStyle`, `RegisterChildComponent`, `SetStringStyle`, `StringStyle`, `Style`, `UnregisterChildComponent` | ArcGIS 5.1 no longer declares it (6)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.ListItemPanelWidget` | `RegisterChildComponent`, `UnregisterChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.LocateWidget` | `BuildRenderTree` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.PopupWidget` | `AutoOpenEnabled`, `Blur`, `CollapseEnabled`, `FetchFeatures`, `GetHtmlContent`, `GetPromises`, `GetSelectedFeatureWidget`, `GetStringContent`, `GetTitle`, `GetVisibility`, `GetVisibleElements`, `GetWidgetContent`, `HtmlContent`, `MaxInlineActions`, `Promises`, `Reposition`, `SelectedFeatureWidget`, `SetHtmlContent`, `SetPromises`, `SetSelectedClusterBoundaryFeatureSymbol`, `SetStringContent`, `SetTitle`, `SetVisibleElements`, `SetWidgetContent`, `SpinnerEnabled`, `StringContent`, `Title`, `VisibleElements`, `WidgetContent` | ArcGIS 5.1 no longer declares it (35)<br>ArcGIS 5.1 deprecates it (3)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.ProWidget` | `LicenseValidator`, `ShouldRender` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Widgets.SearchWidget` | `Blur`, `GetViewModel`, `HasSearchBlurListener`, `HasSearchFocusListener`, `OnJsSearchBlur`, `OnJsSearchFocus`, `OnSearchBlur`, `OnSearchFocus`, `OnSearchSelectResultEvent`, `RegisterChildComponent`, `SetViewModel`, `UnregisterChildComponent`, `ViewModel` | ArcGIS 5.1 no longer declares it (13)<br>GeoBlazor-only member with no ArcGIS counterpart (4) |
| `Components.Widgets.SketchWidget` | `EventRateLimitInMilliseconds`, `GetScale`, `GetVisibleElements`, `GraphicsLayer`, `GraphicsLayerId`, `LayerId`, `OnAfterRenderAsync`, `OnParametersSet`, `OnSketchEvent`, `RegisterChildComponent`, `Scale`, `SetLayer`, `SetScale`, `SetVisibleElements`, `UnregisterChildComponent`, `UpdateGeoBlazorReferences`, `ValidateRequiredChildren`, `VisibleElements` | ArcGIS 5.1 no longer declares it (16)<br>GeoBlazor-only member with no ArcGIS counterpart (7)<br>ArcGIS 5.1 deprecates it (2) |
| `Components.Widgets.SliderWidget` | `AddToTickConfigs`, `DoubleCollectionSteps`, `DoubleSteps`, `GetDoubleCollectionSteps`, `GetDoubleSteps`, `GetVisibleElements`, `HasInputCreatedFunction`, `HasInputFormatFunction`, `HasInputParseFunction`, `HasLabelFormatFunction`, `HasMaxChangeListener`, `HasMaxClickListener`, `HasMinChangeListener`, `HasMinClickListener`, `HasSegmentClickListener`, `HasSegmentDragListener`, `HasThumbChangeListener`, `HasThumbClickListener`, `HasThumbCreatedFunction`, `HasThumbDragListener`, `HasTickClickListener`, `HasTrackClickListener`, `InputCreatedFunction`, `InputFormatFunction`, `InputParseFunction`, `LabelFormatFunction`, `OnJsInputCreatedFunction`, `OnJsMaxChange`, `OnJsMaxClick`, `OnJsMinChange`, `OnJsMinClick`, `OnJsSegmentClick`, `OnJsSegmentDrag`, `OnJsThumbChange`, `OnJsThumbClick`, `OnJsThumbCreatedFunction`, `OnJsThumbDrag`, `OnJsTickClick`, `OnJsTrackClick`, `OnJsValueChanged`, `RegisterGeneratedChildComponent`, `RemoveFromTickConfigs`, `SetDoubleCollectionSteps`, `SetDoubleSteps`, `SetVisibleElements`, `ThumbCreatedFunction`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren`, `ValueChanged`, `VisibleElements` | ArcGIS 5.1 no longer declares it (45)<br>GeoBlazor-only member with no ArcGIS counterpart (14) |
| `Components.Widgets.SupportingWidgetAttachments` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.SupportingWidgetFeatureForm` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.SupportingWidgetFeatureTemplates` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.SupportingWidgetSketch` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.SupportingWidgetVisibleElements` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.SwipeWidget` | `DragLabel`, `GetDragLabel`, `GetVisibleElements`, `SetDragLabel`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 no longer declares it |
| `Components.Widgets.TableListItemPanelWidget` | `RegisterChildComponent`, `UnregisterChildComponent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Components.Widgets.TableListWidget` | `GetVisibleElements`, `HasCustomHandler`, `OnJsFilterPredicate`, `OnListItemCreated`, `OnListItemCreatedHandler`, `SetVisibleElements`, `VisibleElements` | ArcGIS 5.1 no longer declares it (8)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Widgets.TimeSliderWidget` | `GetPropertiesFromWebMap`, `GetViewModel`, `RegisterChildComponent`, `SetPropertiesFromWebMap`, `SetViewModel`, `UnregisterChildComponent`, `ViewModel` | ArcGIS 5.1 no longer declares it (7)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Components.Widgets.TrackWidget` | `EventRateLimitInMilliseconds`, `GetViewModel`, `HasTrackListener`, `OnJsTrack`, `OnTrack`, `OnTrackError`, `SetViewModel`, `ViewModel` | ArcGIS 5.1 no longer declares it (11)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Widgets.Widget` | `BuildRenderTree`, `MapView` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Components.Widgets.ZoomWidget` | `GetViewModel`, `RegisterGeneratedChildComponent`, `SetViewModel`, `UnregisterGeneratedChildComponent`, `ValidateRequiredGeneratedChildren`, `ViewModel` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (3) |
| `Components.ZoomViewModel` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `DependencyExtension` | `AddGeoBlazorPro` | GeoBlazor-only member with no ArcGIS counterpart |
| `Enums.ActiveTool` | `Area`, `DirectLine`, `Distance` | ArcGIS 5.1 no longer declares it |
| `Enums.BingImageryStyle` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Enums.FeatureFormInputType` | `TextElement`, `UtilityNetworkAssociation` | ArcGIS 5.1 no longer declares it |
| `Enums.InputType` | `DatetimeoffsetPicker`, `Field`, `Group`, `Relationship`, `UtilityNetworkAssociations` | ArcGIS 5.1 no longer declares it |
| `Enums.LayerType` | `ProGeoJSON` | ArcGIS 5.1 no longer declares it |
| `Enums.NoDataInterpretation` | `MatchAll`, `MatchAny` | GeoBlazor-only member with no ArcGIS counterpart |
| `Enums.OutputPixelType` | `C128`, `C64`, `F32`, `F64`, `S16`, `S32`, `S8`, `U1`, `U16`, `U2`, `U32`, `U4`, `U8`, `Unknown` | ArcGIS 5.1 no longer declares it |
| `Enums.PointerType` | `Mouse`, `Pen`, `Touch` | ArcGIS 5.1 no longer declares it |
| `Enums.SpatialRelationship` | `Crosses`, `EnvelopeIntersects`, `EqualTo`, `IndexIntersects`, `Intersects`, `Overlaps`, `Relation`, `Touches`, `Within` | ArcGIS 5.1 no longer declares it |
| `Enums.StatisticType` | `CentroidAggregate`, `ConvexHullAggregate`, `EnvelopeAggregate`, `PercentileContinuous`, `PercentileDiscrete` | ArcGIS 5.1 no longer declares it |
| `Enums.SymbolType` | `ShieldLabelSymbol` | ArcGIS 5.1 no longer declares it |
| `Enums.ValueType` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Enums.VerticalAlignment` | `Middle` | ArcGIS 5.1 no longer declares it |
| `Events.BasemapLayerListTriggerActionEvent` | `BasemapLayerListTriggerActionEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.BookmarksBookmarkEditEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.BookmarksBookmarkSelectEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.CatalogLayerListTriggerActionEvent` | `CatalogLayerListTriggerActionEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.CatalogLayerListViewModelTriggerActionEvent` | `CatalogLayerListViewModelTriggerActionEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.CursorUpdateEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.EditorSketchCreateEventDetail` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.EditorSketchUpdateEventDetail` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.EditorViewModelSketchCreateEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.EditorViewModelSketchCreateEventDetail` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.EditorViewModelSketchUpdateEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.EditorViewModelSketchUpdateEventDetail` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.FeatureFormViewModelSubmitEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.FeatureLayerEditsEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.FeatureTableCellClickEvent` | `FeatureTableCellClickEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableCellDblclickEvent` | `FeatureTableCellDblclickEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableCellKeydownEvent` | `FeatureTableCellKeydownEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableCellPointeroutEvent` | `FeatureTableCellPointeroutEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableCellPointeroverEvent` | `FeatureTableCellPointeroverEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableColumnReorderEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.FeatureTableViewModelCellClickEvent` | `FeatureTableViewModelCellClickEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableViewModelCellDblclickEvent` | `FeatureTableViewModelCellDblclickEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableViewModelCellKeydownEvent` | `FeatureTableViewModelCellKeydownEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableViewModelCellPointeroutEvent` | `FeatureTableViewModelCellPointeroutEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableViewModelCellPointeroverEvent` | `FeatureTableViewModelCellPointeroverEvent` | GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.FeatureTableViewModelColumnReorderEvent` | `FeatureTableViewModelColumnReorderEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.FeatureTemplatesSelectEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.FeatureTemplatesViewModelSelectEvent` | `FeatureTemplatesViewModelSelectEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.FeaturesViewModelTriggerActionEvent` | `FeaturesViewModelTriggerActionEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.GeoJSONLayerEditsEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.GeoJSONLayerEditsEventAddedFeatures` | `GeoJSONLayerEditsEventAddedFeatures`, `ObjectId` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.GeoJSONLayerEditsEventDeletedFeatures` | `GeoJSONLayerEditsEventDeletedFeatures`, `ObjectId` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.GeoJSONLayerEditsEventUpdatedFeatures` | `GeoJSONLayerEditsEventUpdatedFeatures`, `ObjectId` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Events.HomeGoEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.HomeViewModelGoEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.JsEvent` | `Type` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.LayerListViewModelTriggerActionEvent` | `LayerListViewModelTriggerActionEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.LayerViewCreateInternalEvent` | `LayerGeoBlazorId`, `LayerObjectRef`, `LayerViewObjectRef` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.LocateEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.LocateViewModelLocateErrorEvent` | `StringError` | ArcGIS 5.1 no longer declares it |
| `Events.MoveEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.MoveStartEventInfo` | `InfoType`, `MoveStartEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.MoveStopEventInfo` | `InfoType`, `MoveStopEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.PrintCompleteEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.PrintSubmitEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.PropertyChangeEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.ReshapeEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.ReshapeStartEventInfo` | `InfoType`, `ReshapeStartEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.ReshapeStopEventInfo` | `InfoType`, `ReshapeStopEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.RotateEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.RotateStartEventInfo` | `InfoType`, `RotateStartEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.RotateStopEventInfo` | `InfoType`, `RotateStopEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.ScaleEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.ScaleStartEventInfo` | `InfoType`, `ScaleStartEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.ScaleStopEventInfo` | `InfoType`, `ScaleStopEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.SceneLayerEditsEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchClearEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchStartEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchSuggestCompleteEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchSuggestStartEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchViewModelSearchClearEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchViewModelSearchCompleteEvent` | `SearchViewModelSearchCompleteEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchViewModelSearchStartEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchViewModelSelectResultEvent` | `SearchViewModelSelectResultEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchViewModelSuggestCompleteEvent` | `SearchViewModelSuggestCompleteEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SearchViewModelSuggestStartEvent` | `SearchViewModelSuggestStartEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SelectionChangeEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.SketchCreateEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchDeleteEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchEvent` | `SketchEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchRedoEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchUndoEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchUpdateEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchViewModelCreateEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchViewModelDeleteEvent` | `SketchViewModelDeleteEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchViewModelRedoEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchViewModelUndoEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SketchViewModelUpdateEvent` | `SketchViewModelUpdateEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderMaxChangeEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderMaxClickEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderMinChangeEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderMinClickEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderSegmentClickEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderSegmentDragEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderThumbChangeEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderThumbClickEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderTickClickEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.SliderTrackClickEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.TimeSliderViewModelTriggerActionEvent` | `TimeSliderViewModelTriggerActionEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.ToolEventInfo` | `InfoType`, `ToolEventInfo` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Events.TrackErrorEvent` | `TrackErrorEvent` | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.TrackTrackErrorEvent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.TrackViewModelTrackErrorEvent` | `StringError` | ArcGIS 5.1 no longer declares it |
| `Events.VertexAddEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.VertexAddEventInfoVertices` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Events.VertexRemoveEventInfo` | `InfoType` | ArcGIS 5.1 no longer declares it |
| `Events.VertexRemoveEventInfoVertices` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.ActionColumnCallback` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.ActionColumnDisabledFunction` | `ActionColumnDisabledFunction`, `JavaScriptFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.BaseFilterPredicate` | `Invoke` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.BasemapFilter` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.ConvertFunction` | `ConvertFunction`, `JavaScriptFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.DateLabelFormatter` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.FetchFeatureInfoFunction` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.FieldColumnTemplateFieldValueFormatFunction` | `FieldColumnTemplateFieldValueFormatFunction`, `JavaScriptFunction` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.FieldValueFormatFunction` | `FieldValueFormatFunction`, `JavaScriptFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.FilterFunction` | `FilterFunction`, `JavaScriptFunction` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.FilterPredicate` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.FormatFunction` | `FormatFunction`, `JavaScriptFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.GetAllHeaders` | `GetAllHeaders`, `JavaScriptFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.GetHeader` | `GetHeader`, `JavaScriptFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.GetResultsHandler` | `Invoke` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.GetSpriteInfo` | `GetSpriteInfo`, `JavaScriptFunction` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.GetSuggestionsHandler` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.GoToOverride` | `Invoke` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.GroupByFunction` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.InputCreatedFunction` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.InputParser` | `InputParser`, `JavaScriptFunction` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.LayerListFilterPredicate` | `Invoke` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.PixelFilterFunction` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.PopupTemplateContentCreator` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.PopupTemplateContentDestroyer` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.ReferenceFilterPredicate` | `Invoke` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.ReverseConvertFunction` | `JavaScriptFunction`, `ReverseConvertFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.SliderLabelFormatter` | `JavaScriptFunction`, `SliderLabelFormatter` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.TableListFilterPredicate` | `Invoke` | GeoBlazor-only member with no ArcGIS counterpart |
| `Functions.TableMenuItemConfigClickFunction` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.TableMenuItemConfigHiddenFunction` | `JavaScriptFunction`, `TableMenuItemConfigHiddenFunction` | ArcGIS 5.1 no longer declares it (2)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Functions.ThumbCreatedFunction` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.TickCreatedFunction` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Functions.UpdateBasemapsCallback` | `Invoke` | ArcGIS 5.1 no longer declares it |
| `Interfaces.IAttributeBinsQueryBinParameters` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IClosestFacilityParametersFacilities` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IClosestFacilityParametersIncidents` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IEditorViewModelActiveWorkflow` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IEditorViewModelGetTemplatesForLayer` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IEditorWidgetActiveWorkflow` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IFeatureFormFieldInputDomain` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IFeatureServiceResourcesBundleLayers` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IFeatureTableActiveFilter` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IFeatureTableViewModelActiveFilters` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IFeatureTableWidgetActiveFilters` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IGeolocationPositioning` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IGoTo` | `HasGoToOverride`, `OnJsGoToOverride` | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.ILegendElement` | `Type` | ArcGIS 5.1 no longer declares it |
| `Interfaces.IMapComponent` | `ProJsModule` | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IMeasurementViewModelActiveViewModel` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IMeshUtilsSource` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.INamedTraceConfigurationTraceConfiguration` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRenderersRenderer` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteStopSymbolsBreak` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteStopSymbolsFirst` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteStopSymbolsLast` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteStopSymbolsMiddle` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteStopSymbolsUnlocated` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteStopSymbolsWaypoint` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteSymbolsDirectionLines` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteSymbolsDirectionPoints` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteSymbolsPointBarriers` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteSymbolsPolygonBarriers` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteSymbolsPolylineBarriers` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IRouteSymbolsRouteInfo` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.IServiceAreaParametersFacilities` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.ISymbol2D` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.ISymbol2D3D` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.ISymbolsFillSymbol` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.ISymbolsMarkerSymbol` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Interfaces.ISymbolsSymbol` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ActionColumn` | `ActionColumnDisabledFunctionDisabled`, `BoolDisabled` | ArcGIS 5.1 no longer declares it |
| `Model.ActionColumnCallbackParams` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ActionColumnDisabledFunctionParams` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AddressQuery` | `AddressQuery` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AiAssistantServices` | `AiAssistantServices` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AiUtilityServices` | `AiUtilityServices` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ArcGISImageServiceCapabilitiesQuery` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ArcGISMapServiceCapabilities` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ArcGISMapServiceCapabilitiesExportMap` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ArcGISMapServiceCapabilitiesExportTiles` | `ArcGISMapServiceCapabilitiesExportTiles` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ArcGISMapServiceCapabilitiesOperations` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ArcGISRest` | `Library` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AsyncFleetRouting` | `AsyncFleetRouting` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AsyncPrintTask` | `AsyncPrintTask` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AsyncRoutingService` | `AsyncRoutingService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.Attachment` | `Attachment` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AttributeTableTemplateElement` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.AutoIntervalBinParameters` | `DateTimeEnd`, `DateTimeStart`, `DoubleEnd`, `DoubleStart` | ArcGIS 5.1 no longer declares it |
| `Model.Barrier` | `Barrier` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.BookmarkThumbnail` | `BookmarkThumbnail` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.BreakPoint` | `BreakPoint` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CSVLayerCapabilities` | `CSVLayerCapabilities` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CSVLayerCapabilitiesAttachment` | `CSVLayerCapabilitiesAttachment` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CSVLayerCapabilitiesData` | `CSVLayerCapabilitiesData` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CSVLayerCapabilitiesEditing` | `CSVLayerCapabilitiesEditing` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CSVLayerCapabilitiesOperations` | `CSVLayerCapabilitiesOperations`, `SupportsResizeAttachments` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 deprecates it (1) |
| `Model.CSVLayerCapabilitiesQuery` | `CSVLayerCapabilitiesQuery`, `SupportsTrueCurve` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 deprecates it (1) |
| `Model.CSVLayerCapabilitiesQueryRelated` | `CSVLayerCapabilitiesQueryRelated` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ColorBackground` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CompositeTransformationGeoTransforms` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CoverageInfo` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.CustomTemplateLayoutTemplateInfo` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ElevationLayerService` | `ElevationLayerService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ElevationQueryResultSampleInfo` | `DemResolution`, `ElevationQueryResultSampleInfo`, `Source` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ExportTileMap` | `ExportTileMap` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureEdits` | `FeatureEdits` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureFormFieldInput` | `FeatureFormFieldInput` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureFormGroupInput` | `FeatureFormGroupInput` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureFormInputBase` | `FeatureFormInputBase` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureLayerMetadata` | `FeatureLayerMetadata` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureQueryResponse` | `FeatureQueryResponse` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureServiceMetadata` | `FeatureServiceMetadata` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureTableWidgetDescription` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureTableWidgetDescription.implicit operator Model` | `FeatureTableWidgetDescription!` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureTableWidgetTitle` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureTableWidgetTitle.implicit operator Model` | `FeatureTableWidgetTitle!` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FeatureViewModelLastEditInfo` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FieldColumnTemplateFieldValueFormatFunctionParams` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FieldValueFormatFunctionParams` | `FieldValueFormatFunctionParams` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FixedBoundariesBinParameters` | `DateTimeCollectionBoundaries`, `DoubleCollectionBoundaries` | ArcGIS 5.1 no longer declares it |
| `Model.FixedIntervalBinParameters` | `DateTimeEnd`, `DateTimeStart`, `DoubleEnd`, `DoubleStart` | ArcGIS 5.1 no longer declares it |
| `Model.FormatFunctionParams` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.FormatPosition` | `FormatPosition` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeoJSONLayerApplyEditsEdits` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeoJSONLayerCapabilities` | `GeoJSONLayerCapabilities` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeoJSONLayerCapabilitiesAttachment` | `GeoJSONLayerCapabilitiesAttachment` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeoJSONLayerCapabilitiesData` | `GeoJSONLayerCapabilitiesData` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeoJSONLayerCapabilitiesEditing` | `GeoJSONLayerCapabilitiesEditing` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeoJSONLayerCapabilitiesOperations` | `GeoJSONLayerCapabilitiesOperations`, `SupportsResizeAttachments` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 deprecates it (1) |
| `Model.GeoJSONLayerCapabilitiesQuery` | `GeoJSONLayerCapabilitiesQuery`, `SupportsTrueCurve` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 deprecates it (1) |
| `Model.GeoJSONLayerCapabilitiesQueryRelated` | `GeoJSONLayerCapabilitiesQueryRelated` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeoJSONStyle` | `GeoJSONStyle` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeocodeService` | `GeocodeService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GeographicTransformation` | `GeographicTransformation` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GoToOverrideParameters` | `GoToOverrideParameters`, `ViewId` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.GoToTarget` | `Center`, `Heading`, `Position`, `Scale`, `Target`, `TargetGeometries`, `TargetGeometry`, `TargetGraphic`, `TargetGraphics`, `Tilt`, `Zoom` | ArcGIS 5.1 no longer declares it |
| `Model.HelperServices` | `HelperServices` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ImageAreaParameters` | `LengthUnitLinearUnit`, `StringLinearUnit` | ArcGIS 5.1 no longer declares it |
| `Model.InputBase` | `ExistsInAllLayers` | ArcGIS 5.1 no longer declares it |
| `Model.LabelGenerator` | `Library` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.LayerSearchSourceFilter` | `LayerSearchSourceFilter` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ListItemPanelContent` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ListItemPanelContent.implicit operator Components.Widgets` | `Widget?` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ListItemPanelContent.implicit operator Microsoft.AspNetCore.Components` | `ElementReference?` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ListItemPanelContent.implicit operator Model` | `ListItemPanelContent!` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.LocatorSearchSourceFilter` | `LocatorSearchSourceFilter` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.LogicComponent` | `CancellationTokenSource`, `Dispose` | ArcGIS 5.1 no longer declares it (1)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Model.MeshCenterAtParameters` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.MeshRotateParameters` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.MeshScaleParameters` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PackagingService` | `PackagingService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PieChartScheme` | `ColorForOtherCategory` | ArcGIS 5.1 no longer declares it |
| `Model.PieChartSchemeOutline` | `PieChartSchemeOutline` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PixelBlockAddDataPlaneData` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PixelBlockAddDataPlaneDataStatistics` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PixelSize` | `SpatialReference` | ArcGIS 5.1 no longer declares it |
| `Model.PixelSizeSpatialReference` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PointBarrier` | `IsServer` | ArcGIS 5.1 no longer declares it |
| `Model.PolygonBarrier` | `IsServer` | ArcGIS 5.1 no longer declares it |
| `Model.PolylineBarrier` | `IsServer` | ArcGIS 5.1 no longer declares it |
| `Model.PortalHub` | `PortalHub` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalHubCommunityOrg` | `PortalHubCommunityOrg` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalHubEvents` | `PortalHubEvents` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalHubSettings` | `PortalHubSettings` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalItemApplicationProxies` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalItemMetadata` | `PortalItemMetadata` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalItemResource` | `Fetch` | ArcGIS 5.1 no longer declares it |
| `Model.PortalLink` | `PortalLink` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalLinks` | `PortalLinks` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalOpenData` | `PortalOpenData` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalOpenDataMigrations` | `PortalOpenDataMigrations` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalOpenDataSettings` | `PortalOpenDataSettings` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalProperties` | `PortalProperties` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalSharedTheme` | `PortalSharedTheme` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalSharedThemeBody` | `PortalSharedThemeBody` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalSharedThemeButton` | `PortalSharedThemeButton` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalSharedThemeHeader` | `PortalSharedThemeHeader` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PortalSharedThemeLogo` | `PortalSharedThemeLogo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PrintLayoutOptions` | `PrintLayoutOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PrintTaskService` | `PrintTaskService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.PrintTemplateService` | `PrintTemplateService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.QueryParameterValues` | `DateTimeCollectionValue`, `DateTimeValue`, `DoubleCollectionValue`, `DoubleValue`, `Name`, `QueryParameterValues`, `StringCollectionValue`, `StringValue` | ArcGIS 5.1 no longer declares it (14)<br>GeoBlazor-only member with no ArcGIS counterpart (2) |
| `Model.QueryRangeValues` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.QueryService` | `Library`, `OnExecuteForExtent`, `OnExecuteForTopExtents`, `OnExecuteQueryJSON`, `OnExecuteQueryPBF`, `OnExecuteRelationshipQuery`, `OnExecuteTopFeaturesQuery`, `QueryResultsMaxSizeLimit` | GeoBlazor-only member with no ArcGIS counterpart (6)<br>ArcGIS 5.1 no longer declares it (3) |
| `Model.RasterInfoPixelSize` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.RasterInfoStatistics` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.RequestResponseData` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.RotatorPanel` | `RotatorPanel` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.RouteParameters` | `RouteParameters` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.RouteStop` | `RouteStop` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.RoutingService` | `RoutingService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SceneLayerApplyEditsEdits` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SceneLayerCapabilitiesQuery` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SceneLayerCapabilitiesQueryRelated` | `SceneLayerCapabilitiesQueryRelated` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ScreenshotArea` | `ScreenshotArea` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ScreenshotOptions` | `ScreenshotOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SearchResponseErrors` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SearchSourceFilter` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.ServiceEditsIdentifierFields` | `ServiceEditsIdentifierFields` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SizeScheme` | `SizeScheme` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SizeSchemeForPointOutline` | `SizeSchemeForPointOutline` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SizeSchemeForPolygonBackgroundOutline` | `SizeSchemeForPolygonBackgroundOutline` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SlideThumbnail` | `SlideThumbnail` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SpatialReferenceInfo` | `SpatialReferenceInfo` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SubtypeSublayerEdits` | `GraphicCollectionDeleteFeatures`, `StringCollectionDeleteFeatures`, `SubtypeSublayerEdits` | ArcGIS 5.1 no longer declares it (4)<br>GeoBlazor-only member with no ArcGIS counterpart (3) |
| `Model.SuggestResponse` | `SuggestTerm` | ArcGIS 5.1 no longer declares it |
| `Model.SuggestResponseErrors` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.SymbolTableElementInfo` | `RampTitleLabel`, `StringLabel` | ArcGIS 5.1 no longer declares it |
| `Model.TemporalDomain` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.Thumbnail` | `ContentType`, `Height`, `ImageData`, `Width` | ArcGIS 5.1 no longer declares it |
| `Model.TimeDimension` | `DateTimeCollectionDefault`, `DateTimeCollectionExtent`, `TimeDimensionIntervalCollectionDefault`, `TimeDimensionIntervalCollectionExtent` | ArcGIS 5.1 no longer declares it |
| `Model.TravelMode` | `UTurnAtJunctions` | ArcGIS 5.1 no longer declares it (2) |
| `Model.TravelModeAttributeParameterValues` | `TravelModeAttributeParameterValues` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.UrlService` | `UrlService` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.UtilityNetworkAssociationInput` | `AbortManager`, `CancellationTokenSource`, `CoreJsModule`, `Id`, `JsComponentReference` | ArcGIS 5.1 no longer declares it |
| `Model.VectorTileLayerCapabilitiesExportTiles` | `VectorTileLayerCapabilitiesExportTiles` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WFSLayerCapabilities` | `WFSLayerCapabilities` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WFSLayerCapabilitiesAttachment` | `WFSLayerCapabilitiesAttachment` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WFSLayerCapabilitiesData` | `WFSLayerCapabilitiesData` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WFSLayerCapabilitiesEditing` | `WFSLayerCapabilitiesEditing` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WFSLayerCapabilitiesOperations` | `SupportsResizeAttachments`, `WFSLayerCapabilitiesOperations` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 deprecates it (1) |
| `Model.WFSLayerCapabilitiesQuery` | `SupportsTrueCurve`, `WFSLayerCapabilitiesQuery` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 deprecates it (1) |
| `Model.WFSLayerCapabilitiesQueryRelated` | `WFSLayerCapabilitiesQueryRelated` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WFSOperationsDescribeFeatureType` | `WFSOperationsDescribeFeatureType` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WFSOperationsGetCapabilities` | `WFSOperationsGetCapabilities` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WebMapProperties` | `WebMapProperties` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WebMapSourceVersion` | `WebMapSourceVersion` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WebMapUpdateFromOptionsThumbnailSize` | `WebMapUpdateFromOptionsThumbnailSize` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WebSceneSourceVersion` | `WebSceneSourceVersion` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WebSceneThumbnailSize` | `WebSceneThumbnailSize` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WebSceneUpdateFromOptionsThumbnailSize` | `WebSceneUpdateFromOptionsThumbnailSize` | GeoBlazor-only member with no ArcGIS counterpart |
| `Model.WfsUtils` | `Library`, `OnGetCapabilities`, `QueryResultsMaxSizeLimit` | ArcGIS 5.1 no longer declares it (3)<br>GeoBlazor-only member with no ArcGIS counterpart (1) |
| `Model.Workflow` | `CancellationTokenSource`, `Workflow` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Options.ArcGISImageServiceFetchPixelsOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.BasemapLayerListCatalogOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.CSVLayerGetFieldDomainOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.CatalogFootprintLayerGetFieldDomainOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.ConvertMeshOptions` | `Location` | ArcGIS 5.1 no longer declares it |
| `Options.CustomTemplateLayoutTemplateInfoLayoutOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.CustomTemplateMapSurroundInfoOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.ElevationLayerCreateElevationSamplerOptions` | `ElevationLayerCreateElevationSamplerOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.ElevationLayerFetchTileOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.ElevationLayerQueryElevationOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.FeatureEditOptions` | `FeatureEditOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.GeoJSONLayerGetFieldDomainOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.GeoLocationOptions` | `GeoLocationOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.GroundCreateElevationSamplerOptions` | `GroundCreateElevationSamplerOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.GroundQueryElevationOptions` | `GroundQueryElevationOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.GroupLayerSaveAsOptionsValidationOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.GroupLayerSaveOptionsValidationOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.HitTestOptions` | `HitTestOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.ImageryTileMixinFetchPixelsOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.LayerListCatalogOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.LayerListKnowledgeGraphOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.MapImageLayerCreateExportImageParametersOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.MapImageLayerFetchImageOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.MeshToBinaryGLTFOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.PopupFetchFeaturesOptions` | `PopupFetchFeaturesOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.PopupOpenOptions` | `ElementReferenceContent`, `WidgetContent` | ArcGIS 5.1 no longer declares it |
| `Options.PortalFetchBasemapsOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.PortalItemAddResourceOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.PortalItemResourceUpdateOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.PrintTemplateExportOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.PrintTemplateLayoutOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.RequestOptions` | `ElementReferenceBody`, `ObjectCollectionBody`, `StringBody` | ArcGIS 5.1 no longer declares it |
| `Options.SceneLayerApplyEditsOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SceneLayerGetFieldDomainOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchToolCreateOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchToolUpdateOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchViewModelCreateCreateOptions` | `SketchViewModelCreateCreateOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchViewModelDefaultCreateOptions` | `SketchViewModelDefaultCreateOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchViewModelDefaultUpdateOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchViewModelDefaultUpdateOptionsHighlightOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchViewModelDefaultUpdateOptionsReshapeOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SketchViewModelUpdateUpdateOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SublayerGetFieldDomainOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.SubtypeSublayerApplyEditsOptions` | `SubtypeSublayerApplyEditsOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.TopologyValidationJobInfoWaitForJobCompletionOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.TraceJobInfoWaitForJobCompletionOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.WFSLayerGetFieldDomainOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.WMSLayerFetchImageOptions` | `TimeExent` | ArcGIS 5.1 no longer declares it |
| `Options.WebMapUpdateFromOptions` | `WebMapUpdateFromOptions` | GeoBlazor-only member with no ArcGIS counterpart |
| `Options.WorkflowCancelOptions` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.FeatureEditsResult` | `Concat`, `FeatureEditsResult` | GeoBlazor-only member with no ArcGIS counterpart (2)<br>ArcGIS 5.1 no longer declares it (1) |
| `Results.NearestPointResult` | `NearestPointResult` | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SceneLayerEditsResult` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SearchResponseResults` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SearchSuggestCompleteEventResults` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SearchViewModelSearchCompleteEventResults` | `SearchViewModelSearchCompleteEventResults` | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SearchViewModelSearchResult` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SearchViewModelSelectResultEventResult` | `SearchViewModelSelectResultEventResult` | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SearchViewModelSuggestCompleteEventResults` | `SearchViewModelSuggestCompleteEventResults` | GeoBlazor-only member with no ArcGIS counterpart |
| `Results.SuggestResponseResults` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Serialization.DrawingToolStringConverter` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
| `Serialization.EnumToKebabCaseStringConverter<T>` | the whole type | GeoBlazor-only member with no ArcGIS counterpart |
