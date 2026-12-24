# Migrating to GeoBlazor V5

GeoBlazor V5 replaces the two V4 packages, `dymaptic.GeoBlazor.Core` and `dymaptic.GeoBlazor.Pro`, with one package,
`dymaptic.GeoBlazor`. It also moves from ArcGIS Maps SDK for JavaScript 4.33 to 5.1. GeoBlazor 4.7 already released
the former Pro code under the MIT license, so V5 does not change what you are allowed to use. It changes how you
reference it.

Most applications need four edits: the package reference, the `using` directives, the service registration if you
called the Pro one, and any hand-written `_content/` paths. C# namespace directives for most namespaces can simply be
deleted; `dymaptic.GeoBlazor.Enums` and `dymaptic.GeoBlazor.Model` need explicit directives. Razor component imports
still need the V5 namespace names. Everything after those sections covers specific APIs, and you can skip the parts
that do not apply to you. The ArcGIS-side changes are in
[`V5-Release-Notes.md`](V5-Release-Notes.md).

## Package reference

Replace both V4 references with one:

```xml
<!-- Remove -->
<PackageReference Include="dymaptic.GeoBlazor.Core" Version="4.*" />
<PackageReference Include="dymaptic.GeoBlazor.Pro" Version="4.*" />

<!-- Add -->
<PackageReference Include="dymaptic.GeoBlazor" Version="5.*" />
```

The one package replaces both V4 packages and includes the analyzers. The namespace, type, and member changes that
come with the merge are in the sections below.

## Namespaces

Every namespace drops its `Core` or `Pro` segment. Nothing else in the namespace changes.

| V4 | V5 |
|---|---|
| `dymaptic.GeoBlazor.Core.Components.Layers` | `dymaptic.GeoBlazor.Components.Layers` |
| `dymaptic.GeoBlazor.Pro.Components.Widgets` | `dymaptic.GeoBlazor.Components.Widgets` |
| `dymaptic.GeoBlazor.Pro.Results` | `dymaptic.GeoBlazor.Results` |

In C# files, delete ordinary `using` directives for the V4 GeoBlazor namespaces instead of rewriting them, except for
`dymaptic.GeoBlazor.Enums` and `dymaptic.GeoBlazor.Model`. The V5 package's `<Using>` items emit global C# imports for
every other GeoBlazor namespace, so those need no replacement directives. The package leaves out `Enums` and `Model`
because their large type sets collide with common framework names: `RenderMode` and `Style` with Blazor and
syntax-highlighting libraries, and `FieldInfo` and `Message` with reflection and Android. Rewrite the two directives to
their V5 names (`dymaptic.GeoBlazor.Enums` and `dymaptic.GeoBlazor.Model`) and keep them in the files that use those
types. This removes the migration boilerplate for the rest and keeps C# imports current as the package adds
namespaces. A fully qualified V4 name still needs its `Core.` or `Pro.` segment removed, because no import shortens a
name that is written out in full.

Razor component tags do not use C# global imports. In `_Imports.razor` and individual Razor components, replace
`dymaptic.GeoBlazor.Core.` and `dymaptic.GeoBlazor.Pro.` with `dymaptic.GeoBlazor.`, then delete any duplicates.
Alternatively, use fully qualified component tags. Keeping these directives in `_Imports.razor` applies them throughout
the folder hierarchy without repeating them on every page. Review alias directives separately because the package does
not define aliases for your application.

C# written in a component's `@code` block is ordinary C# in the same compilation, so the package's global imports cover
it, except for types from `Enums` and `Model`, which still need an explicit `using` or `@using`. An `@using` directive
in a Razor file also becomes a C# `using` in that file's generated code, so it keeps working there too. What the
global imports cannot do is make a component tag resolve.

If a global C# import conflicts with one of your types, set
`<GeoBlazorImplicitUsings>false</GeoBlazorImplicitUsings>` in the project file and add back only the directives you need.
MSBuild tests that property after it has read your project file, so a plain project-level setting is enough; this switch
needs no target.

To drop a single namespace instead, remove the import after the package has added it. Add this target to the
application's project file: a top-level `<Using Remove="..." />` in the project body is evaluated before the package's
targets file adds that import, so on its own it changes nothing.

```xml
<Target Name="RemoveGeoBlazorUsing" BeforeTargets="GenerateGlobalUsings">
  <ItemGroup>
    <Using Remove="dymaptic.GeoBlazor.Functions" />
  </ItemGroup>
</Target>
```

Neither setting removes Razor's `@using` directives.

The `"GeoBlazor"` configuration section and the `RegistrationKey` and `LicenseKey` settings keep their names, so
`appsettings.json` needs no change.

## Service registration

`AddGeoBlazorPro` no longer exists. Call `AddGeoBlazor`, which now registers every service the two V4 methods
registered between them, including the operators and logic components that came from Pro:

```csharp
builder.Services.AddGeoBlazor(builder.Configuration);
```

## Registration key

The registration key is optional, as it has been since 4.7. Your existing GeoBlazor Core or GeoBlazor Pro key is
still recognized. With no key, or with a key GeoBlazor does not recognize, the library prints one reminder to the
console asking you to register at <https://geoblazor.com/keys>. Every feature works either way, and nothing is
blocked or throws.

## Static asset paths

The library's static assets moved from `_content/dymaptic.GeoBlazor.Core/` and `_content/dymaptic.GeoBlazor.Pro/` to
`_content/dymaptic.GeoBlazor/`. The JavaScript entry module is now `geoBlazor.js`. The package no longer ships the
Esri theme CSS, so remove any `<link>` to `assets/esri/themes/*/main.css` instead of rewriting its path.

GeoBlazor loads its own scripts, so you only need to act if you reference these paths yourself. Typical places are
`<link>` and `<script>` tags, Content Security Policy rules, service-worker caches, and PWA manifests.

## Pro base classes and extension classes

The former Pro base classes are gone. Code that derived from them, or checked for them, uses the general base:

| V4 | V5 |
|---|---|
| `ProWidget` | `Widget` |
| `ProLayer` | `Layer` |
| `ProLogicComponent` | `LogicComponent` |

V4 Pro added methods to Core types through static `*ProExtensions` classes, such as `GroundProExtensions`. Those
methods are now ordinary instance methods on the type itself. Calls written as instance calls keep compiling
unchanged:

```csharp
await ground.QueryElevation(multipoint);   // still works
```

Calls written in static form, `using static` directives, and fully qualified references to a `*ProExtensions` class
no longer compile. Rewrite them as instance calls.

## Changes that need a code edit

The changes in this section have no compatibility type or forwarding member, so the compiler reports an error until
you make the edit.

### Renamed and merged V4 types

V5 takes its type names from the ArcGIS 5 package files, so many V4 types were renamed, and the per-owner copies
that V4 kept separate were merged into one shared type. **None of the names below still exists, so code that uses one
no longer compiles.** Replace it with the name in the right-hand column.

A replacement written without a namespace prefix sits in the same namespace as the V4 name it replaces. A prefix such
as `Model.` or `Events.` completes to `dymaptic.GeoBlazor.`, so `Model.ElevationInfo` means
`dymaptic.GeoBlazor.Model.ElevationInfo`.

Some V4 types had public setters where the V5 record is init-only, so an assignment made after construction has to
move into the object initializer.

#### dymaptic.GeoBlazor.Components

| V4 name | V5 name |
|---|---|
| `Position` | `Model.CoordinateConversionPosition` |
| `AuthoringInfoField1ClassBreakInfos` | `AuthoringInfoFieldClassBreakInfos` |
| `BasemapLayerListWidgetVisibleElements` | `BasemapLayerListVisibleElements` |
| `BookmarkOptionsScreenshotSettingsArea` | `Model.TakeScreenshotArea` |
| `CSVLayerElevationInfo` | `Model.ElevationInfo` |
| `CSVLayerElevationInfoFeatureExpressionInfo` | `Model.FeatureExpressionInfo` |
| `FeatureLayerBaseElevationInfo` | `Model.ElevationInfo` |
| `FeatureLayerBaseElevationInfoFeatureExpressionInfo` | `Model.FeatureExpressionInfo` |
| `FeaturesViewModelFetchFeaturesScreenPoint` | `Model.ScreenPoint` |
| `FeaturesViewModelScreenPoint` | `Model.ScreenPoint` |
| `FormInput` | `Input` |
| `GeoJSONLayerElevationInfo` | `Model.ElevationInfo` |
| `GeoJSONLayerElevationInfoFeatureExpressionInfo` | `Model.FeatureExpressionInfo` |
| `GraphicsLayerElevationInfo` | `Model.ElevationInfo` |
| `GraphicsLayerElevationInfoFeatureExpressionInfo` | `Model.FeatureExpressionInfo` |
| `Label` | `LabelClass` |
| `LegendViewModelLayerInfo` | `LegendLayerInfos` |
| `LegendViewModelLayerInfos` | `LegendLayerInfos` |
| `SceneLayerElevationInfo` | `Model.ElevationInfo` |
| `WFSLayerElevationInfo` | `Model.ElevationInfo` |
| `WFSLayerElevationInfoFeatureExpressionInfo` | `Model.FeatureExpressionInfo` |
| `CreateTools` | `Components.CreateToolVisibilityMap` |
| `ExpressionInfo` | `Components.FormExpressionInfo` |
| `FormTemplateExpressionInfo` | `Components.FormExpressionInfo` |
| `SnappingControlsElementsGridControlsElements` | `Components.GridControlVisibleElements` |
| `VisibleElementsSnappingControlsElementsGridControlsElements` | `Components.GridControlsVisibleElements` |
| `SelectionTools` | `Components.SelectionToolVisibilityMap` |
| `SketchWidgetVisibleElements` | `Components.SketchVisibleElements` |
| `SnappingControlsElements` | `Components.SnappingControlsVisibleElements` |
| `ConversionPosition` | `Model.CoordinateConversionPosition` |
| `CatalogFootprintLayerElevationInfo` | `Model.ElevationInfo` |
| `OGCFeatureLayerElevationInfo` | `Model.ElevationInfo` |
| `CatalogFootprintLayerElevationInfoFeatureExpressionInfo` | `Model.FeatureExpressionInfo` |
| `OGCFeatureLayerElevationInfoFeatureExpressionInfo` | `Model.FeatureExpressionInfo` |

#### dymaptic.GeoBlazor.Components.Geometries

| V4 name | V5 name |
|---|---|
| `PolyLine` | `Polyline` |

#### dymaptic.GeoBlazor.Components.Popups

| V4 name | V5 name |
|---|---|
| `TextPopupContent` | `TextContent` |
| `AttachmentsPopupContent` | `Components.AttachmentsContent` |
| `ExpressionPopupContent` | `Components.ExpressionContent` |
| `FieldsPopupContent` | `Components.FieldsContent` |
| `MediaPopupContent` | `Components.MediaContent` |
| `RelationshipPopupContent` | `Components.RelationshipContent` |
| `CustomPopupContent` | `Components.CustomContent` |

#### dymaptic.GeoBlazor.Components.Renderers

| V4 name | V5 name |
|---|---|
| `UniqueValueRendererLegendOptions` | `RendererLegendOptions` |

#### dymaptic.GeoBlazor.Components.Widgets

| V4 name | V5 name |
|---|---|
| `AttachmentsCapabilitiesOperation` | `Components.AttachmentsCapabilitiesOperations` |
| `SupportingWidgetVisibleElements` | `Components.FeatureTemplatesVisibleElements` |
| `SupportingWidgetFeatureForm` | `Components.SupportingWidgetDefaultsFeatureForm` |
| `FeatureTemplateSelectEvent` | `Events.SelectEvent` |
| `SupportingWidgetFeatureTemplates` | `Components.SupportingWidgetDefaultsFeatureTemplates` |
| `SupportingWidgetAttachments` | `Model.SupportingWidgetDefaultsAttachments` |
| `SupportingWidgetSketch` | `Model.SupportingWidgetDefaultsSketch` |

#### dymaptic.GeoBlazor.Events

| V4 name | V5 name |
|---|---|
| `BasemapLayerListTriggerActionEvent` | `LayerListTriggerActionEvent` |
| `FeaturesViewModelTriggerActionEvent` | `ActionEvent` |
| `LayerListViewModelTriggerActionEvent` | `LayerListTriggerActionEvent` |
| `SearchViewModelSearchClearEvent` | `SearchClearEvent` |
| `SearchViewModelSearchCompleteEvent` | `Model.SearchResponse` |
| `SearchViewModelSearchStartEvent` | `SearchStartEvent` |
| `SearchViewModelSelectResultEvent` | `SearchSelectResultEvent` |
| `SearchViewModelSuggestCompleteEvent` | `Model.SuggestResponse` |
| `SearchViewModelSuggestStartEvent` | `SuggestStartEvent` |
| `SliderMaxClickEvent` | `SliderClickEvent` |
| `SliderMinClickEvent` | `SliderClickEvent` |
| `SliderTrackClickEvent` | `SliderClickEvent` |
| `GeoJSONLayerEditsEventAddedFeatures` | `Results.EditedFeatureResult` |
| `GeoJSONLayerEditsEventDeletedFeatures` | `Results.EditedFeatureResult` |
| `GeoJSONLayerEditsEventUpdatedFeatures` | `Results.EditedFeatureResult` |
| `SketchViewModelDeleteEvent` | `Events.DeleteEvent` |
| `TrackErrorEvent` | `Events.ErrorEvent` |
| `CatalogLayerListTriggerActionEvent` | `Events.LayerListTriggerActionEvent` |
| `CatalogLayerListViewModelTriggerActionEvent` | `Events.LayerListTriggerActionEvent` |
| `FeatureTemplatesViewModelSelectEvent` | `Events.SelectEvent` |
| `FeatureTableCellClickEvent` | `Events.TableInteractionCellClickEvent` |
| `FeatureTableViewModelCellClickEvent` | `Events.TableInteractionCellClickEvent` |
| `FeatureTableCellDblclickEvent` | `Events.TableInteractionCellDblclickEvent` |
| `FeatureTableViewModelCellDblclickEvent` | `Events.TableInteractionCellDblclickEvent` |
| `FeatureTableCellKeydownEvent` | `Events.TableInteractionCellKeydownEvent` |
| `FeatureTableViewModelCellKeydownEvent` | `Events.TableInteractionCellKeydownEvent` |
| `FeatureTableCellPointeroutEvent` | `Events.TableInteractionCellPointeroutEvent` |
| `FeatureTableViewModelCellPointeroutEvent` | `Events.TableInteractionCellPointeroutEvent` |
| `FeatureTableCellPointeroverEvent` | `Events.TableInteractionCellPointeroverEvent` |
| `FeatureTableViewModelCellPointeroverEvent` | `Events.TableInteractionCellPointeroverEvent` |
| `FeatureTableViewModelColumnReorderEvent` | `Events.TableInteractionColumnReorderEvent` |
| `SketchViewModelUpdateEvent` | `Events.UpdateEvent` |
| `EditorViewModelSketchCreateEventDetail` | `Events.EditorSketchCreateEventDetail` |
| `MoveStartEventInfo` | `Events.MoveEventInfo` |
| `MoveStopEventInfo` | `Events.MoveEventInfo` |
| `ReshapeStartEventInfo` | `Events.ReshapeEventInfo` |
| `ReshapeStopEventInfo` | `Events.ReshapeEventInfo` |
| `RotateStartEventInfo` | `Events.RotateEventInfo` |
| `RotateStopEventInfo` | `Events.RotateEventInfo` |
| `ScaleStartEventInfo` | `Events.ScaleEventInfo` |
| `ScaleStopEventInfo` | `Events.ScaleEventInfo` |
| `TimeSliderViewModelTriggerActionEvent` | `Events.TimeSliderTriggerActionEvent` |

#### dymaptic.GeoBlazor.Interfaces

| V4 name | V5 name |
|---|---|
| `IEditorViewModelFormViewModel` | `Model.EditorFormViewModel` |
| `IFeatureTableCellDblclickEventNative` | `Model.TableInteractionEventNative` |
| `IFeatureTableCellKeydownEventNative` | `Model.TableInteractionEventNative` |
| `IFeatureTableViewModelCellDblclickEventNative` | `Model.TableInteractionEventNative` |
| `IFeatureTableViewModelCellPointeroutEventNative` | `Model.TableInteractionEventNative` |

#### dymaptic.GeoBlazor.Model

| V4 name | V5 name |
|---|---|
| `ArcGISMapServiceCapabilitiesExportTiles` | `CapabilitiesExportTiles` |
| `BookmarkThumbnail` | `Thumbnail` |
| `CSVLayerCapabilities` | `Components.FeatureLayerCapabilities` |
| `CSVLayerCapabilitiesAttachment` | `Components.LayerAttachmentCapabilities` |
| `FeatureEdits` | `EditingEdits` |
| `GeoJSONLayerCapabilitiesAttachment` | `Components.LayerAttachmentCapabilities` |
| `LayerSearchSourceFilter` | `SearchFilter` |
| `LocatorSearchSourceFilter` | `SearchFilter` |
| `ServiceEditsIdentifierFields` | `IdentifierFields` |
| `SlideThumbnail` | `Thumbnail` |
| `SlideUpdateFromOptionsScreenshot` | `Components.UserSettings` |
| `VectorTileLayerCapabilitiesExportTiles` | `CapabilitiesExportTiles` |
| `WFSOperationsGetCapabilities` | `WFSOperation` |
| `WebMapSourceVersion` | `Components.Version` |
| `WebMapUpdateFromOptionsThumbnailSize` | `ThumbnailSize` |
| `BreakPoint` | `Components.Breakpoint` |
| `CSVLayerCapabilitiesData` | `Components.LayerDataCapabilities` |
| `CSVLayerCapabilitiesEditing` | `Components.LayerEditingCapabilities` |
| `CSVLayerCapabilitiesOperations` | `Components.LayerOperationCapabilities` |
| `CSVLayerCapabilitiesQuery` | `Components.LayerQueryCapabilities` |
| `CSVLayerCapabilitiesQueryRelated` | `Components.QueryRelatedCapabilities` |
| `GeoJSONLayerCapabilities` | `Components.FeatureLayerCapabilities` |
| `GeoJSONLayerCapabilitiesData` | `Components.LayerDataCapabilities` |
| `GeoJSONLayerCapabilitiesEditing` | `Components.LayerEditingCapabilities` |
| `GeoJSONLayerCapabilitiesOperations` | `Components.LayerOperationCapabilities` |
| `GeoJSONLayerCapabilitiesQuery` | `Components.LayerQueryCapabilities` |
| `GeoJSONLayerCapabilitiesQueryRelated` | `Components.QueryRelatedCapabilities` |
| `WFSLayerCapabilities` | `Components.FeatureLayerCapabilities` |
| `WFSLayerCapabilitiesAttachment` | `Components.LayerAttachmentCapabilities` |
| `WFSLayerCapabilitiesData` | `Components.LayerDataCapabilities` |
| `WFSLayerCapabilitiesEditing` | `Components.LayerEditingCapabilities` |
| `WFSLayerCapabilitiesOperations` | `Components.LayerOperationCapabilities` |
| `WFSLayerCapabilitiesQuery` | `Components.LayerQueryCapabilities` |
| `WFSLayerCapabilitiesQueryRelated` | `Components.QueryRelatedCapabilities` |
| `GoToOverrideParameters` | `GoToParameters` |
| `ListItemPanelContent` | `Components.LayerListItemPanelContent` |
| `SceneLayerCapabilitiesQueryRelated` | `Components.QueryRelatedCapabilities` |
| `SubtypeSublayerEdits` | `EditingEdits` |
| `WFSOperationsDescribeFeatureType` | `WFSOperation` |
| `WebSceneSourceVersion` | `Components.Version` |
| `WebSceneThumbnailSize` | `ThumbnailSize` |
| `WebSceneUpdateFromOptionsThumbnailSize` | `ThumbnailSize` |
| `TravelModeAttributeParameterValues` | `Model.AttributeParameterValue` |
| `FormatPosition` | `Model.CoordinateConversionPosition` |
| `PieChartSchemeOutline` | `Model.SchemeOutline` |
| `SizeSchemeForPointOutline` | `Model.SchemeOutline` |
| `SizeSchemeForPolygonBackgroundOutline` | `Model.SchemeOutline` |

#### dymaptic.GeoBlazor.Options

| V4 name | V5 name |
|---|---|
| `FeatureEditOptions` | `EditOptions` |
| `GroundCreateElevationSamplerOptions` | `CreateElevationSamplerOptions` |
| `GroundQueryElevationOptions` | `QueryElevationOptions` |
| `PopupFetchFeaturesOptions` | `FetchFeaturesOptions` |
| `PortalItemAddResourceOptions` | `PortalItemResourceOptions` |
| `PortalItemResourceUpdateOptions` | `PortalItemResourceOptions` |
| `SubtypeSublayerApplyEditsOptions` | `EditOptions` |
| `WebMapSaveAsOptions` | `WebdocSaveAsOptions` |
| `WebMapUpdateFromOptions` | `UpdateFromOptions` |
| `ElevationLayerCreateElevationSamplerOptions` | `Options.CreateElevationSamplerOptions` |
| `SketchViewModelCreateCreateOptions` | `Options.CreateOptions` |
| `SketchViewModelDefaultCreateOptions` | `Options.CreateOptions` |
| `SketchViewModelDefaultUpdateOptionsReshapeOptions` | `Options.SketchReshapeOptions` |

#### dymaptic.GeoBlazor.Results

| V4 name | V5 name |
|---|---|
| `NearestPointResult` | `ProximityResult` |
| `FeatureEditsResult` | `EditsResult` |
| `SearchViewModelSearchCompleteEventResults` | `SearchResults` |
| `SearchViewModelSearchResult` | `SearchSelectResultEventResult` |
| `SearchViewModelSelectResultEventResult` | `SearchResult` |
| `SearchViewModelSuggestCompleteEventResults` | `SuggestResults` |

### Members whose value type changed

| V4 member | V5 replacement |
|---|---|
| `GoToOverride` on `HomeWidget`, `CompassWidget`, `BookmarksWidget`, `SearchWidget`, `PopupWidget`, `TrackWidget`, `CoordinateConversionWidget`, and their view models | `OnGoToOverride`, typed `SupportGoToOverride`, which receives the view and the go-to parameters |
| `BasemapLayerListWidget.ReferenceFilterPredicate` and `BaseFilterPredicate`, `LayerListWidget.FilterPredicate`, `TickConfig.LabelFormatFunction` | The same members now take a lambda expression, which GeoBlazor translates to JavaScript. Pass a lambda; a compiled delegate cannot be converted. |
| `DisabledItemFunction`, the type of `FeatureTemplatesLegacyWidget.OnDisabledItemFunction` | Takes `(layer, template)` only. ArcGIS 5 hands the callback those two values, so read the old `description`, `label` and `thumbnail` off the template: `(template as FeatureTemplate)?.Description`, `.Name` and `.Thumbnail`, the last of which is a `FeatureTemplateThumbnail` rather than an `ElementReference`. |
| `MapView.OnImmediateClick`, `OnImmediateDoubleClick`, `OnDoubleClick`, `OnPointerEnter`, `OnPointerLeave`, `OnPointerDown`, `OnPointerMove`, `OnMouseWheel` | `OnViewImmediateClick`, `OnViewDoubleClick`, `OnViewPointerMove`, `OnViewMouseWheel`, and the other `OnView*` callbacks. Their event payloads follow ArcGIS 5, so update any code that reads the event fields. |
| `PrintViewModel.GetStringAllowedFormats`, `SetStringAllowedFormats`, `GetStringAllowedLayouts`, `SetStringAllowedLayouts` | `GetAllowedFormats`, `SetAllowedFormats`, `GetAllowedLayouts`, `SetAllowedLayouts`, which take collections of `PrintFormat` and `PrintLayout` instead of a string |
| `PopupDockOptions.BreakPoint`, `GetBoolBreakpoint`, `SetBoolBreakpoint` | `Breakpoint`, `GetBreakpoint`, `SetBreakpoint`. The `Breakpoint` component's `BoolValue` carries the old boolean. |
| `LegendViewModel.LayerInfos` | Now `IReadOnlyList<LegendLayerInfos>?` |
| `SceneView.Center`, `Extent`, `Scale` | Now nullable: `Point?`, `Extent?`, `double?` |
| `HistogramConfig.DataLines` | Now `IReadOnlyList<HistogramDataLine>?`. ArcGIS 5 declares one shape for a histogram data line under four names - `DataLineInfos`, `HistogramDataLines`, `HistogramRangeSliderDataLines`, `HistogramConfigDataLines` - and GeoBlazor names it `HistogramDataLine`, a `dymaptic.GeoBlazor.Model` record with `Value` and `Label`. The old `DataLineInfos` class carried the same two members plus the async `Get`/`Set` accessors a generated `MapComponent` has. |
| `AttachmentsQueryResult`, returned by `QueryService.ExecuteAttachmentQuery` and the `QueryAttachments` methods on `SceneLayer`, `Sublayer` and `SubtypeSublayer` | Now maps each objectId to `AttachmentInfo[]`, because ArcGIS returns every attachment of a feature. The V4 type failed to deserialize whenever a feature had attachments. |
| `GroupInput.Description`, `ExistsInAllLayers`, `Layers`, `Open` | No replacement: `GroupInput` now models ArcGIS 5's FeatureForm group input, whose declaration has none of the four. `Open`, the BatchAttributeForm expand/collapse flag, becomes the read-only `InitialState` (`"collapsed"` or `"expanded"`). `GroupInput.Inputs` is retyped from the BatchAttributeForm input family to the FeatureForm one, and `Label` and `Visible` survive as read-only getters. `FeatureFormGroupInput` is the same ArcGIS class. |
| `ListItem.VisibilityMode` | Now `VisibilityMode?`, the enum `GroupLayer.VisibilityMode` already uses, because ArcGIS 5 declares the value set instead of a string. The three members are the same values, `Independent`, `Inherited` and `Exclusive`, so compare against them rather than against a string. |
| `ActionColumn.Callback` | `ActionColumn.OnCallback`. The restored callback receives the action index, graphic and native callback parameters. |
| `ActionColumn.Disabled` | `ActionColumn.OnDisabled`, an expression that returns whether the action is disabled. |
| `FieldColumn.FormatFunction` | Use the inherited `Column.OnFormatFunction`. Use `FieldColumnTemplate.OnFormatFunction` when the callback needs the field-value-specific signature. |
| `FieldColumn.Name` | `FieldColumn.FieldName`. The constructor also accepts an optional `fieldName` parameter. |

`ImageryTileLayer.PixelDataSource` is the one renamed member that still forwards. It reads `Source`, but writes
through the old name are lost, so assign `Source` directly.

### Options records flattened into method parameters

V5 passes these single-option records directly as method parameters instead of publishing a record that nothing accepts:

- Replace `FeatureFormViewModelValidateContingencyConstraintsOptions.IncludeIncompleteViolations` with the `includeIncompleteViolations` parameter of `FeatureFormViewModel.ValidateContingencyConstraints(values, includeIncompleteViolations)`.
- Replace `SlideUpdateFromOptions` with the `screenshot` parameter of `Slide.UpdateFrom(view, screenshot)`. Its `Screenshot` value uses the existing `UserSettings` type.
- Replace `WorkflowPreviousOptions.CancelCurrentStep` with the `cancelCurrentStep` parameter of `CreateFeaturesWorkflow.Previous` or `MergeFeaturesWorkflow.Previous`.
- Replace `MapImageLayerSaveAsOptions`, `FeatureLayerSaveAsOptions`, `GroupLayerSaveAsOptions`, `ImageryLayerSaveAsOptions`, `ImageryTileLayerSaveAsOptions`, `SceneLayerSaveAsOptions`, `WCSLayerSaveAsOptions`, and `WebSceneSaveAsOptions` with the `folder` parameter of `SaveAs(PortalItem portalItem, PortalFolder? folder = null)` on the matching layer or scene. `Folder` maps to `folder`. Those `SaveAs` methods have no `IgnoreUnsupported` parameter.
- Replace `MapImageLayerSaveOptions`, `FeatureLayerSaveOptions`, `GroupLayerSaveOptions`, `ImageryLayerSaveOptions`, `ImageryTileLayerSaveOptions`, `WCSLayerSaveOptions`, `WebMapSaveOptions`, and `WebSceneSaveOptions` with the `ignoreUnsupported` parameter of `Save(bool? ignoreUnsupported = null)` on the same type (`WebDocument2D.Save` for `WebMap`). `IgnoreUnsupported` maps to `ignoreUnsupported`. `SceneLayer.Save()` takes no options.

### Removed interfaces

Six interfaces existed only so V4 Core code could name a Pro type. No class implemented them. The properties that used
them now have concrete types:

| Removed | Property, now |
|---|---|
| `IInput` | `View.Input` and `MapView.Input` are `Input?` |
| `IPresentation` | `WebScene.Presentation` is `Presentation?` |
| `ISliceAnalysis` | `WebsceneInitialViewProperties.Analyses` is `IReadOnlyCollection<IWebSceneSliceAnalysis>?` |
| `IAttachmentElementInput` | `AttachmentElement.Input` is `IAttachmentInputUnion?` |
| `IElevationSource` | No replacement needed |
| `IReplicaProvenanceOptions` | No replacement needed |

### Removed and merged types

- `ProGeoJSONLayer` is merged into `GeoJSONLayer`. Its `(url, sourceJSON, …)` constructor has no equivalent, so set
  `SourceJSON` in an object initializer. `LayerType.ProGeoJSON` is removed.
- `ColorRendererGenerator` is removed and has no replacement.
- `Effect` now stores one or more `EffectItem` entries in `Items`. The single-effect constructor `new Effect(value, scale)` and the implicit string conversion still work. To set scale-dependent effects, pass an `EffectItem` collection to `Effect.Items` or to the `Effect` constructor.
- `AttachmentsWidget` wraps the `<arcgis-attachments>` map component again. It exposes `DisplayType`,
  `Capabilities`, `Graphic`, and the component's `Hide*` parameters. It has no bindable `ViewModel` property; its V4
  `VisibleElements` property,
  `GetVisibleElements`, and `SetVisibleElements` are removed; use the `Hide*` parameters in
  [Widget VisibleElements became Show and Hide parameters](#widget-visibleelements-became-show-and-hide-parameters).
  `Components.Attachments` remains a settings object with no members, not a widget. ArcGIS 5.1 still marks the old
  `Attachments` widget class deprecated; this widget wraps the map component instead. `AttachmentsContent` in a
  popup template and the supporting types `AttachmentsViewModel`, `AttachmentsCapabilities`, and
  `AttachmentsVisibleElements` remain in `dymaptic.GeoBlazor.Components`.
- `VisualVariableResult` is now `ColorVisualVariableResult`.
- `WebScene` now derives from the new `Scene` root component instead of `Map`, and `Ground` is a component rather than
  a model record. Elevation layers become child markup of `Ground`; the string shorthand still works.
- `LayerListWidget.OnListItemCreatedHandler` is now `OnListItemCreatedFunction`, and `HasCustomHandler` is
  `HasListItemCreatedFunction`. `BasemapLayerListWidget` renamed its matching members the same way.
- **The `FeatureForm` input family takes its names from the ArcGIS package files.** V4.7 Pro named these types
  after the aliases that `interfaces.d.ts` re-exports, and each alias is just another name for a class the package
  declares under `widgets/FeatureForm/`. The package name is now the only name, so a type that had two names has
  one:

  | V4.7 name | V5 name |
  |---|---|
  | `FeatureFormFieldInput` | `FieldInput` |
  | `FeatureFormGroupInput` | `GroupInput` |
  | `FeatureFormInputBase` | `InputBase` |
  | `FeatureFormInputBaseType` | `InputBaseType` |
  | `FeatureFormFieldInputInputType` | `FieldInputType` |

  `InputBase` keeps its name but not its shape. In V4.7 it was the `BatchAttributeForm` base, a record with
  `ExistsInAllLayers`, `Description`, `Layers` and `Visible`; in V5 it is the `FeatureForm` mixin, which declares none
  of those. `FieldInput` and `GroupInput` are unchanged in name, and they and the rest of the family now derive from
  the same `InputBase`. `FeatureFormTextElementInput` and `UtilityNetworkAssociationInput` keep their names.

### Other changes found migrating the sample apps

Moving the GeoBlazor sample applications to V5 turned up these compile errors as well. Some date from releases
older than 4.x, so an application that skipped versions may hit them.

| What fails | What to write instead |
|---|---|
| `AddGeoBlazor()` with no arguments | `AddGeoBlazor(builder.Configuration)` |
| `PopupTemplate Title="{Name}"` in Razor | `Title="@("{Name}")"`, so Razor passes the ArcGIS template string literally |
| `<FieldInfo>` child markup inside a popup | `<FieldsContent FieldInfos="@([...])" />` |
| The `dymaptic.GeoBlazor.Objects` namespace | `dymaptic.GeoBlazor.Model` |
| `Dictionary<string, object>` graphic attributes | `AttributesDictionary` |
| `HitTest` returning the old result type | `HitTest` returns `ViewHitTestResult` |
| `OpenPopup(…)` with the old options | `OpenPopup` takes `ViewPopupOpenOptions` |
| Assigning `FeatureSet.Features` after construction | Set it in the initializer; it is init-only |
| The static `Route.Solve` | Inject `RouteService` and call `Solve` |
| `MapView.JsModule` | `JsModuleManager.GetCoreJsModule` |
| `PopupWidget.Close` and `AutoOpenEnabled` | `MapView.ClosePopup` and `SetPopupDisabled` |
| `GoToTarget.TargetGeometry` | `GoToTargetGeometry` |
| The `PopupDockPosition` enum | Qualify it with its namespace; a `PopupDockPosition` record now also exists in `dymaptic.GeoBlazor.Model` |
| `_content/dymaptic.GeoBlazor/assets/esri/themes/*/main.css` links | Remove them; the package no longer ships the Esri theme CSS |
| `FeatureLayer.QueryFeatures` with a `CancellationToken` | Call it without the token; that overload is gone |
| `PopupTemplate ContentFunction=…` or `OnContentFunction=…` | `Content="@PopupTemplateContent.FromFunction(handler)"`, where `handler` returns `Task<IPopupTemplateContentFunctionValue>`; return a `PopupTemplateContentResolved` holding the content elements |
| `ActionButton ClassName="esri-icon-…"` | `Icon="…"` with a Calcite icon name, such as `Icon="pencil"` |

In a MAUI project, `Android.OS.Message` no longer clashes with the package's global imports because
`dymaptic.GeoBlazor.Model` is not imported globally. Add `using dymaptic.GeoBlazor.Model;` only in files that need
GeoBlazor model types.

### SliderWidget wraps the arcgis-slider component

ArcGIS 5 replaced the `Slider` widget with the `<arcgis-slider>` web component from `@arcgis/common-components`,
and `SliderWidget` now wraps that component. The component has a smaller surface, so several V4 members are gone.

| V4 member | V5 |
|---|---|
| `Min`, `Max`, `Values`, `Steps`, `Precision`, `Layout`, `AutoDestroyDisabled` | Unchanged |
| `ViewModel`, `State` | Removed. The component has no view model. |
| `Labels`, `LabelInputsEnabled`, `RangeLabelInputsEnabled` | Use `ShowRangeLabels`, `RangeLabelsEditingEnabled`, `ValueLabelsDisplay` and `ValueLabelsEditingEnabled` |
| `DraggableSegmentsEnabled`, `SyncedSegmentsEnabled`, `ThumbsConstrained`, `SnapOnClickEnabled` | Removed. `SegmentsDraggingDisabled` and `AllowValuesOverlap` cover the closest behavior. |
| `TickConfigs` | Removed. The component has no ticks. |
| `EffectiveMin`, `EffectiveMax` | Use `FullRangeMin` and `FullRangeMax` |
| `TrackElement`, `ThumbElements`, `TickElements`, `SegmentElements`, `LabelElements`, `MinLabelElement`, `MaxLabelElement`, `EffectiveSegmentElements` | Removed. The component does not expose its parts. |
| `OnThumbChange`, `OnThumbClick`, `OnMaxChange`, `OnMinChange`, `OnMaxClick`, `OnMinClick`, `OnSegmentClick`, `OnSegmentDrag`, `OnTickClick`, `OnTrackClick` | Use `OnChange` (a value is committed), `OnRangeChange`, or `OnActiveValueChange` |
| `OnThumbDrag` | Use `OnInput`, which fires while a thumb is dragged. The V4 name is kept as an obsolete forwarder; see [V4 member names that used to fail silently](#v4-member-names-that-used-to-fail-silently). |
| `StepInterval` | Removed. `Steps` holds the positions a thumb may snap to, and GeoBlazor types it as a list, so the component's single-number interval form has no C# spelling. The V4 name is kept as an obsolete error; see [V4 member names that used to fail silently](#v4-member-names-that-used-to-fail-silently). |

`ActiveValue` is new and read-only. It holds the focused thumb's value as text, or `"all"` when the range has focus.
`OnLabelFormatter` is also new: it takes a `SliderLabelFormatter`, whose signature is now
`Task<string?> (double value, SliderLabelFormatterType type)`, without the V4 delegate's third `index` parameter.

### Widget `VisibleElements` became `Show` and `Hide` parameters

In V4.7, sixteen widgets took a `VisibleElements` object to turn parts of the widget on and off, either as a parameter
or as a child component such as `<BookmarksVisibleElements>`. The ArcGIS map components that V5 widgets render don't
have a `visibleElements` property. Each part is its own boolean attribute on the component, and the widget exposes it
as a `Show*` or `Hide*` parameter.

```razor
@* V4.7 *@
<BookmarksWidget>
    <BookmarksVisibleElements AddBookmarkButton="true" EditBookmarkButton="true" />
</BookmarksWidget>

@* V5 *@
<BookmarksWidget ShowAddBookmarkButton="true" ShowEditBookmarkButton="true" />
```

The `VisibleElements` property and its `GetVisibleElements` and `SetVisibleElements` methods are gone from all sixteen
widgets, so C# that uses them no longer compiles. Markup is the trap. Several `*VisibleElements` types still exist in
V5, including `BookmarksVisibleElements`, `PopupVisibleElements`, and `SketchVisibleElements`, so a child like the one
above still compiles. It then throws `InvalidChildElementException` when the widget renders, which turns a prerendered
page into an HTTP 500. Some rows in the rename tables above point at those types; the rename is real, but no widget
takes one as a child.

Watch the direction when you convert a value. `Thumbnail="false"` becomes `HideThumbnail="true"`, and
`Heading="true"` on `BookmarksWidget` becomes `ShowHeading="true"`. The same V4.7 name can land on either side. `Heading`
is `ShowHeading` on `BookmarksWidget` and `HideHeading` on `BasemapLayerListWidget`.

| Widget | V4.7 `VisibleElements` property → V5 parameter |
|---|---|
| `AttachmentsWidget` | `AddButton` → `HideAddButton`, `AddSubmitButton` → `HideAddSubmitButton`, `CancelAddButton` → `HideCancelAddButton`, `CancelUpdateButton` → `HideCancelUpdateButton`, `DeleteButton` → `HideDeleteButton`, `ErrorMessage` → `HideErrorMessage`, `ProgressBar` → `HideProgressBar`, `UpdateButton` → `HideUpdateButton` |
| `BasemapLayerListWidget` | `BaseLayers` → `HideBaseLayers`, `CloseButton` → `ShowCloseButton`, `CollapseButton` → `ShowCollapseButton`, `EditTitleButton` → `ShowEditTitleButton`, `Errors` → `ShowErrors`, `Filter` → `ShowFilter`, `Heading` → `HideHeading`, `ReferenceLayers` → `HideReferenceLayers`, `StatusIndicators` → `HideStatusIndicators`, `TemporaryLayerIndicators` → `ShowTemporaryLayerIndicators` |
| `BasemapToggleWidget` | `Title` → `ShowTitle` |
| `BookmarksWidget` | `AddBookmarkButton` → `ShowAddBookmarkButton`, `CloseButton` → `ShowCloseButton`, `CollapseButton` → `ShowCollapseButton`, `EditBookmarkButton` → `ShowEditBookmarkButton`, `Filter` → `ShowFilter`, `Heading` → `ShowHeading`, `Thumbnail` → `HideThumbnail`, `Time` → `HideTime` |
| `CatalogLayerListWidget` | `CloseButton` → `ShowCloseButton`, `CollapseButton` → `ShowCollapseButton`, `Errors` → `ShowErrors`, `Filter` → `ShowFilter`, `Heading` → `ShowHeading`, `StatusIndicators` → `HideStatusIndicators`, `TemporaryLayerIndicators` → `ShowTemporaryLayerIndicators` |
| `CoordinateConversionWidget` | `CaptureButton` → `HideCaptureButton`, `ExpandButton` → `HideExpandButton`, `InputButton` → `HideInputButton`, `SettingsButton` → `HideSettingsButton`. `Expanded` is new. |
| `EditorWidget` | `CreateFeaturesSection` → `HideCreateFeaturesSection`, `EditFeaturesSection` → `HideEditFeaturesSection`, `LabelsToggle` → `HideLabelsToggle`, `SettingsMenu` → `HideSettingsMenu`, `Sketch` → `HideSketch`, `SnappingControlsElements` → the `HideSnappingControlsElements*` parameters and `ShowSnappingControlsElementsHeader`, `TooltipsToggle` → `HideTooltipsToggle`, `UndoRedoButtons` → `HideUndoRedoButtons` |
| `FeatureFormWidget` | `ReadOnlyNotice` → `HideReadOnlyNotice` |
| `FeatureTemplatesWidget` | `Filter` → `ShowFilter` |
| `FeatureWidget` | `Title` → `HideHeading`, `LastEditedInfo` → `HideLastEditedInfo`, `BoolContent` → `HideContent`, `VisibleContentElementsContent` → one parameter per content type: `HideAttachmentsContent`, `HideCustomContent`, `HideExpressionContent`, `HideFieldsContent`, `HideMediaContent`, `HideTextContent`, `ShowRelationshipContent`, and `ShowUtilityNetworkContent` |
| `LayerListWidget` | `CatalogLayerList` → `HideCatalogLayerList`, `CloseButton` → `ShowCloseButton`, `CollapseButton` → `ShowCollapseButton`, `Errors` → `ShowErrors`, `Filter` → `ShowFilter`, `Heading` → `ShowHeading`, `StatusIndicators` → `HideStatusIndicators`, `TemporaryLayerIndicators` → `ShowTemporaryLayerIndicators` |
| `PopupWidget` | `ActionBar` → `HideActionBar`, `CloseButton` → `HideCloseButton`, `CollapseButton` → `HideCollapseButton`, `FeatureListLayerTitle` → `HideFeatureListLayerTitle`, `FeatureMenuHeading` → `HideFeatureMenuHeading`, `FeatureNavigation` → `HideFeatureNavigation`, `Heading` → `HideHeading`, `Spinner` → `HideSpinner` |
| `SketchWidget` | `CreateTools` → one parameter per tool: `HideCreateToolsCircle`, `HideCreateToolsMultipoint`, `HideCreateToolsPoint`, `HideCreateToolsPolygon`, `HideCreateToolsPolyline`, `HideCreateToolsRectangle`, `ShowCreateToolsFreehandPolygon`, `ShowCreateToolsFreehandPolyline`, and `ShowCreateToolsText`; `DeleteButton` → `HideDeleteButton`, `DuplicateButton` → `HideDuplicateButton`, `LabelsToggle` → `HideLabelsToggle`, `SelectionCountLabel` → `HideSelectionCountLabel`, `SelectionTools` → `HideSelectionToolsLassoSelection` and `HideSelectionToolsRectangleSelection`, `SettingsMenu` → `HideSettingsMenu`, `SnappingControls` → `HideSnappingControls`, `SnappingControlsElements` → the `HideSnappingControlsElements*` parameters and `ShowSnappingControlsElementsHeader`, `TooltipsToggle` → `HideTooltipsToggle`, `UndoRedoMenu` → `HideUndoRedoMenu` |
| `SliderWidget` | `RangeLabels` → `ShowRangeLabels`; for `Labels`, see [SliderWidget wraps the arcgis-slider component](#sliderwidget-wraps-the-arcgis-slider-component) for `ValueLabelsDisplay` |
| `SwipeWidget` | `Divider` → `HideDivider`, `Handle` → `HideHandle` |
| `TableListWidget` | `CloseButton` → `ShowCloseButton`, `CollapseButton` → `ShowCollapseButton`, `Errors` → `ShowErrors`, `Filter` → `ShowFilter`, `Heading` → `ShowHeading`, `StatusIndicators` → `HideStatusIndicators`, `TemporaryTableIndicators` → `ShowTemporaryTableIndicators` |

### V4 member names that used to fail silently

When markup passes a name the component does not declare as a parameter, Blazor collects it in the component's
unmatched attributes. On a GeoBlazor component those attributes are splatted onto the map element, so a V4 name that V5
renamed or removed compiled without a warning and then rendered as a DOM attribute. The element got `style="Ruler"`,
or an inline handler that threw `ReferenceError: OnMapPointerMove is not defined` as soon as the page ran.

Each affected name now has a member of its own, so it can never reach the element. Three shapes, matching what V5
still supports:

- **A renamed member forwards, with a warning.** The old name keeps working and the compiler names the new one.
  Where the payload type also changed, the forwarder declares the V5 payload, so a handler whose parameter is typed
  with the V4 event still fails to compile. That error is the point: it names the member to move to.
- **`ScaleBarWidget.Style` forwards, with a warning.** It holds the V4 enum `ScaleBarWidgetStyle` and casts to
  `BarStyle`'s `ScaleBarStyle`, so both the markup and the property type keep compiling.
- **A member V5 removed outright is an obsolete error.** It has no V5 member to forward to, and a warning would
  still compile and still do nothing. The member itself is inert. Reading one through reflection yields the default
  value and writing it does nothing, because the error belongs to the compiler, not to a framework that enumerates
  the component's parameters.

The `[Obsolete]` attribute reaches C# call sites. Razor markup passes a parameter name as a string, so markup gets
no compiler message either way: a forwarder keeps the old name working, and an obsolete-error member leaves the old
name doing nothing without the element ever seeing it as an attribute. That is still an improvement over the
`ReferenceError` an inline DOM handler threw, but it is not a build failure, and the compiler message above applies
to C# callers only.

For the `SliderWidget` event names and their replacements, see
[SliderWidget wraps the arcgis-slider component](#sliderwidget-wraps-the-arcgis-slider-component).

| Type | V4 name | V5 name | How the old name behaves |
|---|---|---|---|
| `MapView`, `SceneView` | `OnDoubleClick` | `OnViewDoubleClick` | Forwards, with a warning. The payload is `DoubleClickEvent`, not the V4 `ClickEvent`. |
| `MapView`, `SceneView` | `OnHold` | `OnViewHold` | Forwards, with a warning. The payload is `HoldEvent`. |
| `MapView`, `SceneView` | `OnImmediateClick` | `OnViewImmediateClick` | Forwards, with a warning. The payload is `ImmediateClickEvent`. |
| `MapView`, `SceneView` | `OnImmediateDoubleClick` | `OnViewImmediateDoubleClick` | Forwards, with a warning. The payload is `ImmediateDoubleClickEvent`. |
| `MapView`, `SceneView` | `OnMouseWheel` | `OnViewMouseWheel` | Forwards, with a warning. The payload is `ViewMouseWheelEvent`. |
| `MapView`, `SceneView` | `OnPointerDown`, `OnPointerEnter`, `OnPointerLeave`, `OnPointerMove`, `OnPointerUp` | `OnViewPointerDown`, `OnViewPointerEnter`, `OnViewPointerLeave`, `OnViewPointerMove`, `OnViewPointerUp` | Forwards, with a warning. Each payload is the matching `Pointer*Event`. |
| `MapView`, `SceneView` | `OnBlur`, `OnFocus` | None | Obsolete error. `<arcgis-map>` raises neither event, and V5 has no member that could. |
| `ScaleBarWidget` | `Style` | `BarStyle` | Forwards, with a warning, keeping the V4 enum. The generated `GetStyle`/`SetStyle` accessors forward too, with the same V4 enum, so a V4 call site still compiles. |
| `SliderWidget` | `OnThumbDrag` | `OnInput` | Forwards, with a warning. `OnInput` carries no payload, and it fires on every value change rather than only while a thumb is dragged. |
| `SliderWidget` | `StepInterval` | `Steps` | Obsolete error. `Steps` exists, but GeoBlazor types it as the positions a thumb may snap to, so the interval form has no C# spelling. |

The `MapView` and `SceneView` rows apply to both types, because V4 `SceneView` inherited `MapView`'s parameters.

### Removed infrastructure members

These were plumbing between the two V4 packages. Application code rarely touches them, but custom components that
extend GeoBlazor might:

- `MapComponent.ProJsModule`, `ProViewJsModule`, and `ProNotFound`
- The `proJsModule` parameter of `UpdateGeoBlazorReferences`
- `LogicComponent.Library`
- `JsModuleManager.GetProJsModule`, and the `library` parameter of `GetLogicComponent`
- `ProAssembly`, `ProFeatureNotAvailableException`, and `ProCSharpToJSFunctionConverter`. The converter's methods
  moved to `CSharpToJSFunctionConverter`.

## Types that ArcGIS 5 no longer declares

V4.7 shipped the 55 public types below and V5 does not, because the ArcGIS 5.1.17 JavaScript API no longer declares the class, interface, property or event each one models. Nothing in GeoBlazor V5 returns or accepts them, so a call that used one would have had no JavaScript counterpart to talk to.

If you construct one of these yourself and pass it back, there is nothing left on the ArcGIS side to receive it. Drop the type, or use the V5 type named in the entry that replaced it.

| Removed type | Why ArcGIS 5 no longer has it |
|---|---|
| `AttachmentCapabilities` | `EditorItem.capabilities` is typed `EditorEditingCapabilities`, and the old `attachmentCapabilities` and `defaultEditingCapabilities` members are gone. |
| `CoverageDescriptionV100` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV100DomainSet` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV100DomainSetSpatialDomain` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV100DomainSetSpatialDomainOffset` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV100DomainSetSpatialDomainOrigin` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV100RangeSet` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV100RangeSetAxis` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV100SupportedCRSs` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110Domain` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110DomainSpatialDomain` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110DomainSpatialDomainOffset` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110DomainSpatialDomainOrigin` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110Range` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110RangeAxis` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV110Resolution` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201BoundedBy` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201BoundedByEnvelopeAllDims` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201DomainSet` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201DomainSetResolution` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201EoMetadata` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201EoMetadataObservation` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201RangeType` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CoverageDescriptionV201Resolution` | `WCSLayer` no longer exposes `coverageDescription`; coverage metadata now arrives through `coverageInfo`, typed `WCSCoverageInfo`. |
| `CreateBoxParametersSize` | `Mesh.createBox` no longer takes a `size` shape. |
| `DefaultEditingCapabilities` | `EditorItem.capabilities` is typed `EditorEditingCapabilities`, and the old `attachmentCapabilities` and `defaultEditingCapabilities` members are gone. |
| `EditedFeatureResultEditedFeatures` | `FeatureLayer` no longer declares the `editedFeatureResult` shape. |
| `EditedFeatureResultEditedFeaturesUpdates` | `FeatureLayer` no longer declares the `editedFeatureResult` shape. |
| `ElevationSamplerChangedEvent` | The `ElevationSampler` no longer declares a `changed` event. |
| `ExifInfoTags` | `AttachmentInfo` no longer declares `exifInfo`. |
| `FeatureEditResultError` | `FeatureLayer` no longer declares the `featureEditResult` shape. |
| `FieldOrder` | `AttributeTableTemplate.orderByFields` is typed `AttributeTableFieldOrder` instead. |
| `ICreateFeaturesWorkflowDataFullTemplate` | ArcGIS 5 declares no `CreateFeaturesWorkflowDataFullTemplate` interface. |
| `ICreationInfoTemplate` | ArcGIS 5 declares no `CreationInfoTemplate` interface. |
| `IElementsElement` | ArcGIS 5 declares no `ElementsElement` interface. |
| `IHighlightLayerViewMixin` | ArcGIS 5 declares no `HighlightLayerViewMixin`. |
| `IQueryMixin` | ArcGIS 5 declares no `QueryMixin` interface. |
| `ITemplateItemTemplate` | ArcGIS 5 declares no `TemplateItemTemplate` interface. |
| `ITemporalSceneLayer` | ArcGIS 5 declares no `TemporalSceneLayer` mixin. |
| `KMLLayerViewMapImage` | `KMLLayerView` no longer exposes `MapImage`; map images are `KMLMapImage` now. |
| `LocateErrorEvent` | The locate widget declares no `error` event type. |
| `RasterFunctionInfo` | `ImageryLayer` no longer declares `RasterFunctionInfo`. |
| `RasterMultidimensionalInfoVariables` | `RasterInfo` no longer declares `multidimensionalInfo`. |
| `RasterMultidimensionalInfoVariablesDimensions` | `RasterInfo` no longer declares `multidimensionalInfo`. |
| `ResultTypeJSON` | `TraceParameters` no longer declares `resultTypes`. |
| `SearchBlurEvent` | The `Search` widget declares no `blur`, `focus` or `complete` event; the suggest events replaced them. |
| `SearchCompleteEvent` | The `Search` widget declares no `blur`, `focus` or `complete` event; the suggest events replaced them. |
| `SearchCompleteEventResults` | The `Search` widget declares no `blur`, `focus` or `complete` event; the suggest events replaced them. |
| `SearchFocusEvent` | The `Search` widget declares no `blur`, `focus` or `complete` event; the suggest events replaced them. |
| `StatisticDefinitionStatisticParameters` | `StatisticDefinition` no longer declares `statisticType`. |
| `TimeDimensionInterval` | `WMSSublayer` no longer declares the `TimeDimensionInterval` shape. |
| `TimeDimensionIntervalResolution` | `WMSSublayer` no longer declares the `TimeDimensionInterval` shape. |
| `UniqueValuesResultUniqueValueInfos` | `uniqueValues` statistics no longer return `uniqueValueInfos`. |

## Members that V5 no longer declares

V5 preview builds exposed the members below, which ArcGIS declares on no type, and the shipped release removes them.
None of them shipped in 4.7, so an application upgrading from 4.7 cannot reference one. The table records them for
code written against a preview build.

Each one came from an inline object literal, meaning the brace-delimited shape a TypeScript signature writes in place
of a named type, such as the `{ count, extent }` pair `Layer.queryExtent` returns. The reader that turns ArcGIS's
TypeScript declarations into the GeoBlazor model treated the members of such a literal as members of the declaring
class, so a method's return shape became a set of Blazor parameters.

| Removed members | Types that no longer declare them | The literal they came from |
|---|---|---|
| `Extent` | `AnnotationFeatureLayer`, `BuildingComponentSublayer`, `BuildingComponentSublayerView`, `CatalogFootprintLayer`, `CatalogLayer`, `CSVLayer`, `DimensionFeatureLayer`, `FeatureLayer`, `GeoJSONLayer`, `IArcGISImageService`, `ImageryLayer`, `KnowledgeGraphSublayer`, `OrientedImageryLayer`, `ParquetLayer`, `PointCloudLayerView`, `PointCloudLayerViewMixin`, `SceneLayer`, `SceneLayerView`, `SubtypeGroupLayer`, `WFSLayer` | the `{ count, extent }` pair `queryExtent` returns |
| `ContentType`, `Data`, `GlobalId`, `Name` | `AttachmentElementInput` | the object `stageAddAttachment` takes as its argument |
| `Checked`, `Indeterminate` | `FieldInput` | the shape `multipleChoiceOtherChoiceCheckboxState` returns |
| `Count` | `PortalUser` | the array `fetchTags` returns |
| `FrameInfo`, `MissionInfo`, `PlatformInfo` | `VideoPlayerViewModel` | the shape `metadata` returns |

`AttachmentElementInputData` goes with them. That record existed only to type the removed `AttachmentElementInput.Data`
member, and nothing else in the library names it. `Data` itself never reached the public surface, so only the record's
removal changes what a caller can name.

## Behavior changes

- **A property that ArcGIS types as `value | handler` keeps both halves.** The generator recognized only a bare
  `Function` or an inline arrow as the function half of a union, so a union whose function arm was a *named* alias
  collapsed onto the handler and the value was dropped. `SearchWidget.IncludeDefaultSourcesDisabled`
  (`boolean | SourcesHandler`) is the reported case: the boolean was missing, so
  `IncludeDefaultSources="false"` reached no parameter and the default World Geocoding Service stayed in the source
  list. Five more types regained their value arm in the same change: `SearchViewModel.IncludeDefaultSources`,
  `ActionColumnConfig.Disabled`, `TableMenuItemConfig.Disabled` and `TableMenuItemConfig.Hidden` (all `bool?`),
  `FeatureTableWidget.Description` and `FeatureTableWidget.TableTitle` (both `string?`), plus the `Disabled`
  parameter on the `ActionColumn` record. Each one's handler moved to the `On<Name>Function` shape `ExpandWidget`
  already used, so `OnDisabled` becomes `OnDisabledFunction` on `ActionColumn`, `ActionColumnConfig` and
  `TableMenuItemConfig`, `OnHidden` on `TableMenuItemConfig` becomes `OnHiddenFunction`, `OnDescription` and
  `OnTableTitle` on `FeatureTableWidget` become `OnDescriptionFunction` and `OnTableTitleFunction`, and
  `OnIncludeDefaultSources` on `SearchViewModel` becomes `OnIncludeDefaultSourcesFunction`. The matching
  `Has<Name>` flags gain the same `Function` suffix, the `Js<Name>Function` function-body properties become
  `Js<Name>FunctionFunction`, and the two types whose handler was a plain `OnJs...` method gain it too:
  `TableMenuItemConfig.OnJsHidden` becomes `OnJsHiddenFunction`, `FeatureTableWidget.OnJsDescription` and
  `OnJsTableTitle` become `OnJsDescriptionFunction` and `OnJsTableTitleFunction`, and `TableMenuItemConfig` and
  `FeatureTableWidget` also rename `OnJsDisabled` and the plain `OnJsDescription` the same way.
  `SearchWidget.IncludeDefaultSources` still works: it is an obsolete forwarder holding the opposite value, and it
  brings the V4 `GetIncludeDefaultSources` and `SetIncludeDefaultSources` methods with it.

- **Methods that ArcGIS documents as returning a result now return it.** ArcGIS writes some result shapes inline
  rather than naming a type, such as the `{ count, extent }` pair `queryExtent` returns. The generator read only
  the first member of such a shape, so the method's C# return type resolved to nothing and the wrapper awaited the
  call without keeping its result. `AnnotationFeatureLayer.QueryExtent`, `DimensionFeatureLayer.QueryExtent`,
  `ImageryLayer.QueryExtent`, `ParquetLayer.QueryExtent`, `PointCloudLayerView.QueryExtent`,
  `PointCloudLayerViewMixin.QueryExtent` and `IArcGISImageService.QueryExtent` now return
  `Task<ExtentQueryResult?>`, the record that carries the count and extent, instead of a bare `Task`.
  `QueryService.ExecuteForExtent` had the matching defect one layer down: its hand-written C# already asked
  for `ExtentQueryResult?`, but the generated JavaScript wrapper discarded the value, so the method returned null
  on every call. Code that awaited one of these and ignored the result still compiles unchanged.
  `PortalUser.FetchTags` changes shape rather than just gaining a type. V4 returned `Task<string[]?>`, the tag names
  alone; ArcGIS 5 returns an object per tag carrying the tag and how many items use it, so the V5 method returns
  `Task<PortalUserFetchTag[]?>`. Read `tag.Tag` where the old code read the array element.
- **`AreaMeasurement2DViewModel.Measurement` reports the finished measurement.** ArcGIS 5.1 types the value as a
  plain shape, which GeoBlazor modeled as an interface with no implementing type, so every read came back null. The
  new `WidgetAreaMeasurement` record carries the measured polygon, its area in square meters, and its perimeter in
  meters.
- **Set-typed options now take effect.** Some ArcGIS members are JavaScript `Set` objects rather than arrays:
  `CreatePopupTemplateOptions.VisibleFieldNames` and `WebLinkChart.applyLayout`'s `RootEntityIds`. GeoBlazor could only
  send them as arrays, which ArcGIS ignored, so setting the option did nothing. Both now arrive as the `Set` ArcGIS
  expects.
- **Code paths that used to return null now run.** In V4, about 550 code paths in the JavaScript layer checked whether
  Pro was loaded and returned null when it was not. With one package they always run, so an operation that quietly
  returned null in a Core-only V4 application now completes, or throws if it fails. Feature reduction on layers and
  attribute-bin queries are the most visible examples. If your tests asserted a null result there, update them.
- **A layer is loaded before a layer method queries it.** A generated method on a layer now calls
  `Layer.Load` before it resolves the layer's JavaScript object, and the hand-written `MapImageLayer.FetchImage`,
  `MapImageLayer.FetchImageHtmlAsString`, `WMSLayer.FetchImageHtmlAsString` and the obsolete
  `ImageryLayer.FetchImage` now do the same, so a layer declared in markup outside a `MapView`
  (no parent registers it, so nothing else builds it) is created in JavaScript and the call runs.
  Before, such a layer had no JavaScript object and the method returned null without sending a request, which
  made `FeatureLayer.QueryFeatures` look like an empty result. A layer inside a `Map` that has not rendered yet
  is built by the call itself instead of returning null.
  A layer constructed in code and never rendered, such as a `new FeatureLayer(...)` that no rendered `Map` or
  `MapView` was given, still cannot be built, because a component built in code receives neither `IJSRuntime`
  nor `JsModuleManager`: the method now throws the `InvalidOperationException` that `Load` raises, naming both,
  instead of returning null. Call `Load(IJSRuntime, JsModuleManager, CancellationToken)` on such a layer first
  so the method can run. A `GeoJSONLayer` built in code with a `Url` skips the automatic pre-parse unless
  `ApplyStyles` is `true`, so it needs no `HttpClient` and loads through the runtime overload like any other layer.
  With `ApplyStyles="true"`, the parse runs before `Load`, needs the `HttpClient` that only a rendered component
  receives, and throws a `NullReferenceException` without one; give it an `HttpClient` and load it through the runtime
  overload before the call, or declare it in a rendered `Map`. A layer a view registered behaves as it did before.
- **White-labeling works for everyone.** The `WhiteLabel` parameter on `MapView` and `SceneView` used to be ignored
  without Pro. It now removes the GeoBlazor branding in every application.
- **`ElementRef` arguments now work in interop.** In Core-only V4 applications an `ElementRef` passed through
  GeoBlazor's JavaScript interop arrived unresolved. It now resolves to the element.
- **Small Blazor Server returns no longer stream.** A JavaScript method return under 16 KB now arrives in a single
  SignalR message instead of a stream. Larger returns still stream,
  so the default SignalR `MaximumReceiveMessageSize` of 32 KB needs no change. If your app lowered that limit below
  16 KB, set `GeoBlazor:ServerTextReturnThreshold` in configuration to a value under your limit, or to `0` to stream
  every return as V4 did. WebAssembly and MAUI Hybrid apps are not affected by the setting.
- **Small Blazor Server events no longer stream, and the generated `OnJs*` handlers changed shape.** An event
  payload under 16 KB now arrives as text in the handler call instead of a stream for the repeating events (pointer,
  drag, extent, click) in Server. Above the threshold the payload still streams, so the default SignalR
  `MaximumReceiveMessageSize` needs no change, and `GeoBlazor:ServerTextReturnThreshold` controls both directions as
  it already did. WebAssembly and MAUI Hybrid apps keep the stream. The generated `[JSInvokable]` methods that
  JavaScript calls are documented "for internal use only" and now take a
  `dymaptic.GeoBlazor.Serialization.JsEventArgument` instead of an `IJSStreamReference`; an application that
  overrode one of them needs to read the payload with `jsEventArgument.ReadAsync<T>()` instead of
  `jsStreamRef.ReadJsStreamReferenceAsJSON<T>()`. The `OnReactiveWatcherUpdate` and `OnReactiveListenerTriggered`
  callbacks changed the same way.
- **Re-registering a reactive listener replaces the earlier one.** `AddReactiveListener`, `AddReactiveWatcher` and
  `AddReactiveWaiter` keep one tracker per event name or expression, and a second registration for the same one now
  removes the first. Before, the first JavaScript listener stayed live while the dictionary entry was overwritten,
  so a handler registered from `OnViewRendered`, which fires once per render settle, ran once per registration
  instead of once per event. An application that registered the same expression twice on purpose to run two
  handlers now needs two distinct expressions or its own handler-level fan-out.
- **Setters for members ArcGIS 5 made read-only no longer write.** ArcGIS 5 declares `Layer.PersistenceEnabled`,
  `View.Magnifier`, `SceneView.Animation`, `ImageryTileLayer.ServiceRasterInfo`, `OrientedImageryLayer.LayerIndex`
  and `PortalBasemapsSource.Basemaps` with a getter and no setter. The C# setters stay so existing code compiles,
  but the JavaScript write is gone: it was a thrown `TypeError` in strict mode, so `SetPersistenceEnabled` and
  friends are now no-ops. Read the value back through the matching getter instead of setting it.
- **Types ArcGIS declares `abstract` are now abstract in C#.** ArcGIS marks a type `abstract` when it is never
  instantiated itself, and a generated JavaScript builder that constructed one was calling a constructor with no
  usable behavior. The C# type now carries the same modifier, so `new` on it no longer compiles. Most of the
  affected types were added in V5 and are unaffected in practice; the two that shipped in V4.7 are
  `BaseTileLayer` and `GroupLayerView`, and an application that constructed either one must build a concrete
  subclass instead, for example `TileLayer`, or whichever layer view corresponds to its layer type.
- **Eight layer views are concrete classes again.** `BuildingSceneLayerView`, `DimensionLayerView`,
  `ImageryLayerView`, `ImageryTileLayerView`, `LineOfSightLayerView`, `MediaLayerView`, `SceneLayerView` and
  `ViewshedLayerView` were abstract during V5 development, which meant GeoBlazor could not build one from the layer
  view ArcGIS returned, and `LayerViewCreateEvent.LayerView` came back null for those layers. Each is
  a concrete class with the usual pair of constructors now. Code that cast the value to one of these types works
  without change. If an ArcGIS layer type has no dedicated GeoBlazor layer view, GeoBlazor returns
  `UnclassifiedLayerView` instead of null.
- **A `base-tile` layer arrives as an `UnknownLayer` instead of null.** `BaseTileLayer` stays abstract, because
  ArcGIS never instantiates it and V5 asks a consumer to build a concrete subclass, so the layer converter has
  no concrete class to build for it. A custom `BaseTileLayer` subclass in JavaScript reports
  `type: "base-tile"`, and reading that layer back as a `Layer` used to return null; it now returns an
  `UnknownLayer` carrying the layer-level members (id, title, opacity, visibility, full extent, list mode and
  visibility time extent). That is the same fallback every other layer type without a dedicated class already
  gets.

## Other moved and removed V4.7 symbols

The sections above cover the changes most applications run into. The tables here fill in the rest, from a
symbol-by-symbol comparison of the V4.7 Core and Pro public APIs against V5. They use V5 namespace spelling for both
columns, so a V4.7 name like `dymaptic.GeoBlazor.Core.Components.TileInfo` appears as `Components.TileInfo`.

<!-- generated tables start -->
### Types that changed namespace or name

Rows where only the namespace changed need no edit in C# files for most namespaces, because the package adds a global
import for every GeoBlazor namespace except `Enums` and `Model`; rows involving those two need an explicit `using`.
They still break a fully qualified name, and a Razor file whose `@using` list misses the new namespace. Rows where the
name changed, such as `ActiveTool` to `SketchTool`, need a rename.

| V4.7 type | V5 type |
|---|---|
| `BlazorMode` | `Settings.BlazorMode` |
| `Components.ActiveLayerInfo` | `Model.ActiveLayerInfo` |
| `Components.AttachmentsOrderByInfo` | `Model.AttachmentsOrderByInfo` |
| `Components.BookmarksViewModel` | `Components.Widgets.BookmarksWidget` |
| `Components.CapabilitiesQueryRelated` | `Model.CapabilitiesQueryRelated` |
| `Components.CodedValue<T>` | `Components.CodedValue` |
| `Components.CodedValueDomain<T>` | `Components.CodedValueDomain` |
| `Components.CompassViewModel` | `Components.Widgets.CompassWidget` |
| `Components.DisplayFilterInfo` | `Model.DisplayFilterInfo` |
| `Components.EditorWidgetVisibleElements` | `Model.EditorVisibleElements` |
| `Components.ElementExpressionInfo` | `Model.ElementExpressionInfo` |
| `Components.ElevationInfo` | `Model.ElevationInfo` |
| `Components.FeatureExpressionInfo` | `Model.FeatureExpressionInfo` |
| `Components.FeatureServiceLayerInfo` | `Model.FeatureServiceLayerInfo` |
| `Components.FeatureSnappingLayerSource` | `Model.FeatureSnappingLayerSource` |
| `Components.FieldInfo` | `Model.FieldInfo` |
| `Components.GeometryEngine` | `Components.Logic.GeometryEngine` |
| `Components.HomeViewModel` | `Components.Widgets.HomeWidget` |
| `Components.LayerFloorInfo` | `Model.LayerFloorInfo` |
| `Components.Layers.FeatureReduction` | `Components.FeatureReduction` |
| `Components.LocateViewModel` | `Components.Widgets.LocateWidget` |
| `Components.LocationService` | `Components.Logic.LocationService` |
| `Components.MapComponentSerializationRecord` | `Serialization.MapComponentSerializationRecord` |
| `Components.NetworkService` | `Components.Logic.NetworkService` |
| `Components.OrderByInfo` | `Model.OrderByInfo` |
| `Components.PieChartGenerator` | `Components.Logic.PieChartGenerator` |
| `Components.Popups.PopupContent` | `Components.PopupContent` |
| `Components.Popups.PopupTemplateGenerator` | `Components.Logic.PopupTemplateGenerator` |
| `Components.RouteService` | `Components.Logic.RouteService` |
| `Components.SubtypeSublayer` | `Components.Layers.SubtypeSublayer` |
| `Components.TileInfo` | `Model.TileInfo` |
| `Components.TimeInfo` | `Model.TimeInfo` |
| `Components.TimeSliderAction` | `Components.ActionBase` |
| `Components.TrackInfo` | `Model.TrackInfo` |
| `Components.TrackPartInfo` | `Model.TrackPartInfo` |
| `Components.TrackViewModel` | `Components.Widgets.TrackWidget` |
| `Components.UniqueValueInfo` | `Model.UniqueValueInfo` |
| `Enums.ActiveTool` | `Enums.SketchTool` |
| `Events.GeolocationPosition` | `Model.GeolocationPosition` |
| `Functions.PopupTemplateContentCreator` | `Model.PopupTemplateContentCreator` |
| `GeoBlazorSettings` | `Settings.GeoBlazorSettings` |
| `IAppValidator` | `Settings.IAppValidator` |
| `Interfaces.IElement` | `Components.IElement` |
| `JsModuleManager` | `Settings.JsModuleManager` |
| `Model.CoordinateConversionViewModel` | `Components.CoordinateConversionViewModel` |
| `Model.FeatureLayerCapabilities` | `Components.FeatureLayerCapabilities` |
| `Model.Geotrigger` | `Components.Geotrigger` |
| `Model.GeotriggersInfo` | `Components.GeotriggersInfo` |
| `Model.HeightModelInfo` | `Components.HeightModelInfo` |
| `Model.LogicComponent` | `Components.Logic.LogicComponent` |
| `Model.NetworkElement` | `Components.NetworkElement` |
| `Model.QueryParameterValues` | `Model.ParameterValue` |
| `Model.QueryService` | `Components.Logic.QueryService` |
| `Model.SymbolTableElementInfo` | `Components.Symbols.SymbolTableElementInfo` |
| `Model.WfsUtils` | `Components.Logic.WfsUtils` |

### Members that moved to another type

Each member below has a V5 counterpart on a different type. Some moved unchanged; others were retargeted to a
related V5 member whose type or signature differs, so check the V5 declaration before replacing a call. Where the V5
type is a base class of the V4.7 type, as `MapRenderRoot` is for `MapView`, calls through the V4.7 type keep
compiling. Otherwise, reach the member through the V5 type.

| V4.7 type | V5 type | Members |
|---|---|---|
| `Components.ArcGISImageServiceCapabilities` | `Components.ServiceCapabilities` | `Operations`, `Query`, `ValidateRequiredGeneratedChildren` |
| `Components.ArcGISImageServiceCapabilitiesOperations` | `Components.CapabilitiesOperations` | `GetSupportsQuery`, `SetSupportsQuery`, `SupportsQuery` |
| `Components.AreaMeasurement2DViewModelMeasurement` | `Components.AreaMeasurementAnalysis` | `Geometry`, `GetGeometry`, `SetGeometry` |
| `Components.AreaMeasurement2DViewModelMeasurement` | `Components.AreaMeasurementLabel` | `Area`, `Perimeter` |
| `Components.AreaMeasurement2DViewModelMeasurementLabel` | `Components.AreaMeasurementLabel` | `Area`, `GetArea`, `GetPerimeter`, `Perimeter`, `SetArea`, `SetPerimeter` |
| `Components.AuthoringInfoField` | `Components.AuthoringInfoVisualVariable` | `Field`, `GetField`, `GetNormalizationField`, `NormalizationField`, `SetField`, `SetNormalizationField` |
| `Components.AuthoringInfoField` | `Model.AuthoringInfoFieldInfo` | `Label` |
| `Components.AuthoringInfoField1ClassBreakInfos` | `Model.AuthoringInfoClassBreakInfo` | `MaxValue`, `MinValue` |
| `Components.CSVLayerElevationInfo` | `Components.Layers.CSVLayer` | `ValidateRequiredGeneratedChildren` |
| `Components.CSVLayerView` | `Components.FeatureLikeLayerView` | `AvailableFields`, `FeatureEffect`, `Filter`, `GetAvailableFields`, `GetFeatureEffect`, `GetFilter`, `GetMaximumNumberOfFeatures`, `GetMaximumNumberOfFeaturesExceeded`, `Highlight`, `MaximumNumberOfFeatures`, `MaximumNumberOfFeaturesExceeded`, `SetFeatureEffect`, `SetFilter`, `SetMaximumNumberOfFeatures`, `ValidateRequiredGeneratedChildren`, `DataUpdating`, `GetDataUpdating`, `GetHasAllFeatures`, `GetHasAllFeaturesInView`, `GetHasFullGeometries`, `HasAllFeatures`, `HasAllFeaturesInView`, `HasFullGeometries` |
| `Components.Capabilities` | `Components.CapabilitiesQueryAttributeBins` | `ValidateRequiredGeneratedChildren` |
| `Components.CatalogFootprintLayerElevationInfo` | `Components.Layers.CatalogFootprintLayer` | `ValidateRequiredGeneratedChildren` |
| `Components.ColumnTableMenuConfig` | `Components.TableMenuConfig` | `AddToItems`, `Disabled`, `GetDisabled`, `GetItems`, `GetOpen`, `Items`, `Open`, `RemoveFromItems`, `SetDisabled`, `SetItems`, `SetOpen`, `ValidateRequiredGeneratedChildren` |
| `Components.DistanceMeasurement2DViewModelMeasurement` | `Components.DistanceMeasurementAnalysis` | `Geometry`, `GetGeometry`, `SetGeometry` |
| `Components.EditorWidgetVisibleElements` | `Components.Widgets.EditorWidget` | `ValidateRequiredGeneratedChildren` |
| `Components.ElevationSamplerDemResolution` | `Components.ElevationSamplerDemResolutionRange` | `GetMax`, `GetMin`, `Max`, `Min`, `SetMax`, `SetMin` |
| `Components.FeatureLayerView` | `Components.FeatureLikeLayerView` | `AvailableFields`, `FeatureEffect`, `Filter`, `GetAvailableFields`, `GetFeatureEffect`, `GetFilter`, `GetMaximumNumberOfFeatures`, `GetMaximumNumberOfFeaturesExceeded`, `Highlight`, `MaximumNumberOfFeatures`, `MaximumNumberOfFeaturesExceeded`, `SetFeatureEffect`, `SetFilter`, `SetMaximumNumberOfFeatures`, `ValidateRequiredGeneratedChildren`, `DataUpdating`, `GetDataUpdating`, `GetHasAllFeatures`, `GetHasAllFeaturesInView`, `GetHasFullGeometries`, `HasAllFeatures`, `HasAllFeaturesInView`, `HasFullGeometries` |
| `Components.FeatureServiceLayerInfo` | `Components.FeatureService` | `GetUrl`, `SetUrl`, `Url` |
| `Components.FeatureServiceLayerInfo` | `Model.ServiceLayerInfo` | `Name` |
| `Components.FeatureTemplatesVisibleElements` | `Components.FeatureTemplateVisibleElements` | `Filter`, `GetFilter`, `SetFilter` |
| `Components.GeoJSONLayerElevationInfo` | `Components.Layers.GeoJSONLayer` | `ValidateRequiredGeneratedChildren` |
| `Components.GeoJSONLayerView` | `Components.FeatureLikeLayerView` | `AvailableFields`, `FeatureEffect`, `Filter`, `GetAvailableFields`, `GetFeatureEffect`, `GetFilter`, `GetMaximumNumberOfFeatures`, `GetMaximumNumberOfFeaturesExceeded`, `Highlight`, `MaximumNumberOfFeatures`, `MaximumNumberOfFeaturesExceeded`, `SetFeatureEffect`, `SetFilter`, `SetMaximumNumberOfFeatures`, `ValidateRequiredGeneratedChildren`, `DataUpdating`, `GetDataUpdating`, `GetHasAllFeatures`, `GetHasAllFeaturesInView`, `GetHasFullGeometries`, `HasAllFeatures`, `HasAllFeaturesInView`, `HasFullGeometries` |
| `Components.LayerListCatalogOptionsVisibleElements` | `Components.LayerListVisibleElements` | `Errors`, `Filter`, `GetErrors`, `GetFilter`, `GetStatusIndicators`, `GetTemporaryLayerIndicators`, `SetErrors`, `SetFilter`, `SetStatusIndicators`, `SetTemporaryLayerIndicators`, `StatusIndicators`, `TemporaryLayerIndicators` |
| `Components.LayerListKnowledgeGraphOptionsVisibleElements` | `Components.LayerListVisibleElements` | `Errors`, `Filter`, `GetErrors`, `GetFilter`, `GetStatusIndicators`, `SetErrors`, `SetFilter`, `SetStatusIndicators`, `StatusIndicators` |
| `Components.Layers.BaseTileLayer` | `Components.Layers.TileLayer` | `HasRefreshListener`, `OnRefresh` |
| `Components.Layers.OGCFeatureLayer` | `Components.Layers.FeatureLayer` | `HasRefreshListener`, `OnRefresh` |
| `Components.Layers.WebTileLayer` | `Components.Layers.TileLayer` | `HasRefreshListener`, `OnRefresh` |
| `Components.OGCFeatureLayerElevationInfo` | `Components.Layers.OGCFeatureLayer` | `ValidateRequiredGeneratedChildren` |
| `Components.OGCFeatureLayerView` | `Components.FeatureLikeLayerView` | `QueryAggregates`, `QueryExtent`, `QueryFeatureCount`, `QueryFeatures`, `QueryObjectIds`, `AvailableFields`, `FeatureEffect`, `Filter`, `GetAvailableFields`, `GetFeatureEffect`, `GetFilter`, `GetMaximumNumberOfFeatures`, `GetMaximumNumberOfFeaturesExceeded`, `Highlight`, `MaximumNumberOfFeatures`, `MaximumNumberOfFeaturesExceeded`, `SetFeatureEffect`, `SetFilter`, `SetMaximumNumberOfFeatures`, `ValidateRequiredGeneratedChildren`, `CreateAggregateQuery`, `DataUpdating`, `GetDataUpdating`, `GetHasAllFeatures`, `GetHasAllFeaturesInView`, `GetHasFullGeometries`, `HasAllFeatures`, `HasAllFeaturesInView`, `HasFullGeometries`, `QueryAttributeBins` |
| `Components.PixelBlockStatistics` | `Components.PixelBlockBandStatistics` | `GetMaxValue`, `GetMinValue`, `GetNoDataValue`, `MaxValue`, `MinValue`, `NoDataValue` |
| `Components.Position` | `Components.PositioningService` | `ValidateRequiredGeneratedChildren` |
| `Components.PrintViewModelTemplatesInfo` | `Components.PrintViewModel` | `ValidateRequiredGeneratedChildren` |
| `Components.SliderViewModel` | `Components.SliderVisibleElements` | `Labels` |
| `Components.Views.MapView` | `Components.MapRenderRoot` | `AddGraphic`, `AddGraphics`, `AddLayer`, `AddWidget`, `AllowDefaultEsriLogin`, `ApiKey`, `AppId`, `AuthenticationInitialized`, `AuthenticationManager`, `BackgroundColor`, `Center`, `Class`, `Configuration`, `ErrorMessage`, `EventRateLimitInMilliseconds`, `Extent`, `ExtentChangedInJs`, `ExtentSetByCode`, `GetCursor`, `GetDotNetActionObjectReference`, `GetDotNetPopupTemplateObjectReference`, `GetId`, `GetPopupWidget`, `GraphicSerializationChunkSize`, `Highlights`, `Latitude`, `Load`, `LoadOnRender`, `Longitude`, `Map`, `MapRenderTimeoutInMilliseconds`, `NeedsRender`, `OnAfterRenderAsync`, `OnExceptionHandler`, `OnExtentChanged`, `OnJavascriptError`, `OnJavascriptErrorHandler`, `OnJavascriptExtentChanged`, `OnJavascriptSpatialReferenceChanged`, `OnJsViewInitialized`, `OnJsViewRendered`, `OnParametersSetAsync`, `OnSpatialReferenceChanged`, `OnViewInitialized`, `OnViewRendered`, `PopupEnabled`, `PromptForArcGISKey`, `PromptForOAuthLogin`, `QueryResultsMaxSizeLimit`, `Refresh`, `RegisterChildComponent`, `RenderView`, `Rendering`, `Rotation`, `Scale`, `SetCursor`, `ShouldUpdate`, `ShowZoomWidget`, `SpatialReference`, `Style`, `UnregisterChildComponent`, `UpdateView`, `ValidateRequiredChildren`, `ViewJsModule`, `WhiteLabel`, `Zoom` |
| `Components.Views.SceneView` | `Components.MapRenderRoot` | `OnJavascriptExtentChanged`, `UpdateView` |
| `Components.WFSLayerElevationInfo` | `Components.Layers.WFSLayer` | `ValidateRequiredGeneratedChildren` |
| `Components.WFSLayerView` | `Components.FeatureLikeLayerView` | `AvailableFields`, `FeatureEffect`, `Filter`, `GetAvailableFields`, `GetFeatureEffect`, `GetFilter`, `GetMaximumNumberOfFeatures`, `GetMaximumNumberOfFeaturesExceeded`, `Highlight`, `MaximumNumberOfFeatures`, `MaximumNumberOfFeaturesExceeded`, `SetFeatureEffect`, `SetFilter`, `SetMaximumNumberOfFeatures`, `ValidateRequiredGeneratedChildren`, `DataUpdating`, `GetDataUpdating`, `GetHasAllFeatures`, `GetHasAllFeaturesInView`, `GetHasFullGeometries`, `HasAllFeatures`, `HasAllFeaturesInView`, `HasFullGeometries` |
| `Components.WebMapFloorFilter` | `Model.FloorFilter` | `Enabled`, `Facility`, `Level`, `LongNames`, `Minimized`, `PinnedLevels`, `Site` |
| `Components.Widgets.BasemapLayerListWidget` | `Components.BasemapLayerListViewModel` | `HasCustomBaseListHandler`, `HasCustomReferenceListHandler`, `OnBaseListItemCreatedHandler`, `OnReferenceListItemCreatedHandler` |
| `Components.Widgets.CatalogLayerListWidget` | `Components.CatalogLayerListViewModel` | `HasCustomHandler`, `OnListItemCreated`, `OnListItemCreatedHandler` |
| `Components.Widgets.EditorWidget` | `Components.EditorViewModel` | `DeleteAssociationFromWorkflow`, `DeleteFeatures`, `GetValueOptions`, `SetValueOptions`, `ValueOptions` |
| `Components.Widgets.FeatureTemplatesWidget` | `Components.Widgets.FeatureTemplatesLegacyWidget` | `EnableListScroll`, `GetEnableListScroll`, `HeadingLevel`, `SelectionMode`, `SetEnableListScroll` |
| `Components.Widgets.LayerListWidget` | `Components.LayerListViewModel` | `OnListItemCreated` |
| `Components.Widgets.SketchWidget` | `Components.SketchViewModel` | `ActiveTooltip`, `GetActiveTooltip`, `GetValueOptions`, `SetValueOptions`, `UpdateOnGraphicClick`, `ValueOptions` |
| `Components.Widgets.SwipeWidget` | `Components.SwipeViewModel` | `AddToLeadingLayers`, `AddToTrailingLayers`, `RemoveFromLeadingLayers`, `RemoveFromTrailingLayers` |
| `Events.EditorViewModelSketchUpdateEvent` | `Events.UpdateEvent` | `ToolEventInfo` |
| `Events.FeatureFormViewModelSubmitEvent` | `Events.FeatureFormSubmitEvent` | `Invalid`, `Values` |
| `Events.FeatureTemplatesSelectEvent` | `Events.SelectEvent` | `Item`, `Template` |
| `Events.LocateErrorEvent` | `Events.ErrorEvent` | `Error` |
| `Events.SketchCreateEvent` | `Events.CreateEvent` | `Graphic`, `State`, `Tool`, `ToolEventInfo` |
| `Events.SketchDeleteEvent` | `Events.DeleteEvent` | `Graphics`, `Tool` |
| `Events.SketchRedoEvent` | `Events.RedoEvent` | `Graphics`, `Tool` |
| `Events.SketchUndoEvent` | `Events.UndoEvent` | `Graphics`, `Tool` |
| `Events.SketchUpdateEvent` | `Events.UpdateEvent` | `Aborted`, `Graphics`, `State`, `Tool`, `ToolEventInfo` |
| `Events.SketchViewModelCreateEvent` | `Events.CreateEvent` | `Graphic`, `State`, `Tool`, `ToolEventInfo` |
| `Events.SketchViewModelRedoEvent` | `Events.RedoEvent` | `Graphics`, `Tool` |
| `Events.SketchViewModelUndoEvent` | `Events.UndoEvent` | `Graphics`, `Tool` |
| `Events.SliderThumbChangeEvent` | `Events.ThumbChangeEvent` | `OldValue` |
| `Events.SliderThumbClickEvent` | `Events.SliderThumbDragEvent` | `Index`, `Value` |
| `Events.TrackTrackErrorEvent` | `Events.ErrorEvent` | `Error` |
| `Events.VertexAddEventInfoVertices` | `Events.VertexAddEvent` | `VertexIndex` |
| `Events.VertexRemoveEventInfoVertices` | `Events.VertexRemoveEvent` | `VertexIndex` |
| `Model.ActionColumnCallbackParams` | `Model.ActionColumnCallbackParameters` | `Native` |
| `Model.ArcGISImageServiceCapabilitiesQuery` | `Model.CapabilitiesQuery` | `MaxRecordCount`, `SupportsDistinct`, `SupportsOrderBy`, `SupportsPagination`, `SupportsSqlExpression`, `SupportsStandardizedQueriesOnly`, `SupportsStatistics`, `SupportsTrueCurve` |
| `Model.ArcGISMapServiceCapabilitiesExportMap` | `Components.MapServiceCapabilitiesExportMap` | `SupportsArcadeExpressionForLabeling`, `SupportsCIMSymbols`, `SupportsDynamicLayers`, `SupportsSublayerDefinitionExpression`, `SupportsSublayerOrderBy`, `SupportsSublayerVisibility`, `SupportsSublayersChanges` |
| `Model.ArcGISMapServiceCapabilitiesOperations` | `Components.MapServiceCapabilitiesOperations` | `SupportsExportMap`, `SupportsExportTiles`, `SupportsIdentify`, `SupportsTileMap` |
| `Model.Attachment` | `Components.Attachment` | `Attachment` |
| `Model.CSVLayerCapabilitiesOperations` | `Components.CapabilitiesOperations` | `SupportsResizeAttachments` |
| `Model.CSVLayerCapabilitiesQuery` | `Model.CapabilitiesQuery` | `SupportsTrueCurve` |
| `Model.CustomTemplateLayoutTemplateInfo` | `Model.LayoutTemplateInfo` | `PageSize`, `PageUnits` |
| `Model.DefaultEditingCapabilities` | `Model.EditingCapabilities` | `Create`, `Delete`, `ReliesOnOwnerAdminPrivileges`, `Update` |
| `Model.EditedFeatureResultEditedFeatures` | `Components.EditedFeatures` | `SpatialReference` |
| `Model.EditedFeatureResultEditedFeaturesUpdates` | `Components.EditedFeaturesUpdate` | `Current`, `Original` |
| `Model.Effect` | `Model.EffectItem` | `Scale`, `Value` |
| `Model.ElevationQueryResultSampleInfo` | `Model.ElevationQuerySampleInfo` | `Source` |
| `Model.ExifInfoTags` | `Model.ExifInfo` | `Name` |
| `Model.FeatureViewModelLastEditInfo` | `Model.LastEditInfo` | `Date`, `User` |
| `Model.FieldColumnTemplateFieldValueFormatFunctionParams` | `Model.FieldColumn` | `Field` |
| `Model.FieldValueFormatFunctionParams` | `Model.FieldValueFormatFunctionParameters` | `Attachments`, `Column`, `Feature`, `Field`, `Index`, `RelatedRecords`, `Value`, `VirtualIndex` |
| `Model.FormatFunctionParams` | `Model.FormatFunctionParameters` | `Attachments`, `Column`, `Feature`, `Field`, `Index`, `RelatedRecords`, `Value`, `VirtualIndex` |
| `Model.GeoJSONLayerCapabilitiesOperations` | `Components.CapabilitiesOperations` | `SupportsResizeAttachments` |
| `Model.GeoJSONLayerCapabilitiesQuery` | `Model.CapabilitiesQuery` | `SupportsTrueCurve` |
| `Model.PixelBlockAddDataPlaneDataStatistics` | `Components.PixelBlockBandStatistics` | `MaxValue`, `MinValue`, `NoDataValue` |
| `Model.RasterInfoPixelSize` | `Model.PixelSize` | `X`, `Y` |
| `Model.RasterMultidimensionalInfoVariables` | `Components.RasterMultidimensionalInfoVariable` | `Description`, `Name`, `Unit` |
| `Model.RasterMultidimensionalInfoVariablesDimensions` | `Components.RasterMultidimensionalInfoVariable` | `Description`, `Name`, `Unit` |
| `Model.RequestResponse<T>` | `Model.RequestResponse` | `HttpStatus`, `RequestOptions`, `Ssl`, `Url` |
| `Model.SceneLayerCapabilitiesQuery` | `Model.CapabilitiesQuery` | `MaxRecordCount`, `SupportsCacheHint`, `SupportsCentroid`, `SupportsDisjointSpatialRelationship`, `SupportsDistance`, `SupportsDistinct`, `SupportsExtent`, `SupportsGeometryProperties`, `SupportsHavingClause`, `SupportsHistoricMoment`, `SupportsOrderBy`, `SupportsPagination`, `SupportsPercentileStatistics`, `SupportsQuantization`, `SupportsQuantizationEditMode`, `SupportsQueryGeometry`, `SupportsResultType`, `SupportsReturnMesh`, `SupportsSqlExpression`, `SupportsStandardizedQueriesOnly`, `SupportsStatistics`, `SupportsTrueCurve` |
| `Model.SearchResponseErrors` | `Results.SearchResult` | `SourceIndex` |
| `Model.SuggestResponseErrors` | `Results.SuggestResult` | `SourceIndex` |
| `Model.Thumbnail` | `Model.ThumbnailSize` | `Height`, `Width` |
| `Model.UniqueValuesResultUniqueValueInfos` | `Model.UniqueValueCountInfo` | `Count`, `Value` |
| `Model.WFSLayerCapabilitiesOperations` | `Components.CapabilitiesOperations` | `SupportsResizeAttachments` |
| `Model.WFSLayerCapabilitiesQuery` | `Model.CapabilitiesQuery` | `SupportsTrueCurve` |
| `Options.BasemapLayerListCatalogOptions` | `Components.Widgets.BasemapLayerListWidget` | `FilterPlaceholder`, `MinFilterItems` |
| `Options.CustomTemplateLayoutTemplateInfoLayoutOptions` | `Options.LayoutOptions` | `CustomTextElements`, `HasAuthorText`, `HasCopyrightText`, `HasLegend`, `HasTitleText`, `MapSurroundInfos` |
| `Options.CustomTemplateMapSurroundInfoOptions` | `Options.MapSurroundInfoOptions` | `ScaleBar` |
| `Options.ElevationLayerFetchTileOptions` | `Components.ElevationSampler` | `NoDataValue` |
| `Options.ElevationLayerQueryElevationOptions` | `Options.QueryElevationOptions` | `DemResolution`, `ReturnSampleInfo` |
| `Options.ImageryTileMixinFetchPixelsOptions` | `Components.Layers.ImageryTileLayer` | `Interpolation` |
| `Options.LayerListKnowledgeGraphOptions` | `Components.Widgets.LayerListWidget` | `SelectionMode` |
| `Options.MapImageLayerCreateExportImageParametersOptions` | `Components.Layers.MapImageLayer` | `TimeExtent` |
| `Options.MapImageLayerFetchImageOptions` | `Options.FetchImageOptions` | `PixelRatio`, `Rotation` |
| `Options.PortalItemAddResourceOptions` | `Components.PortalItem` | `Access` |
| `Options.PortalItemResourceUpdateOptions` | `Components.PortalItem` | `Access` |
| `Options.PrintTemplateLayoutOptions` | `Options.LayoutOptions` | `CustomTextElements` |
| `Options.SketchToolCreateOptions` | `Options.CreateOptions` | `DefaultZ`, `HasZ`, `PreserveAspectRatio` |
| `Options.SketchToolUpdateOptions` | `Options.UpdateOptions` | `EnableZ`, `HighlightOptions`, `ReshapeOptions`, `ToggleToolOnClick`, `Tool` |
| `Options.SketchViewModelDefaultUpdateOptions` | `Options.UpdateOptions` | `EnableZ`, `ToggleToolOnClick` |
| `Options.SketchViewModelDefaultUpdateOptionsHighlightOptions` | `Components.HighlightOptions` | `Name` |
| `Options.SketchViewModelDefaultUpdateOptionsReshapeOptions` | `Options.ReshapeOptions` | `EdgeOperation`, `ShapeOperation`, `VertexOperation` |
| `Options.SketchViewModelUpdateUpdateOptions` | `Options.UpdateOptions` | `EnableZ`, `ToggleToolOnClick`, `Tool` |
| `Options.TraceJobInfoWaitForJobCompletionOptions` | `Options.TraceJobInfoWaitForValidateOptions` | `Interval` |
| `Results.SceneLayerEditsResult` | `Results.EditsResult` | `AddFeatureResults`, `DeleteFeatureResults`, `UpdateFeatureResults` |
| `Results.SearchResponseResults` | `Results.SearchResult` | `SourceIndex` |
| `Results.SearchSuggestCompleteEventResults` | `Results.SearchSuggestResult` | `SourceIndex` |
| `Results.SearchViewModelSearchResult` | `Results.SearchResult` | `Extent` |
| `Results.SizeVisualVariableResult` | `Model.SizeVisualVariableResultBase` | `BasemapId`, `BasemapTheme`, `DefaultValuesUsed`, `IsGrid`, `SizeScheme`, `Statistics`, `VisualVariables` |
| `Results.SuggestResponseResults` | `Results.SuggestResult` | `SourceIndex` |

### `Get` and `Set` methods that became properties

V4 generated an async `GetX()` and `SetX()` pair for many properties. In V5 most of these types are records, so `X`
is a plain property with `get` and `init`, and the method pair is gone. Read `X` directly, and set it in the object
initializer or with a `with` expression. Some properties kept a getter or a protected setter; those exceptions are
noted after the table.

| V4.7 type | Properties |
|---|---|
| `Components.ActiveLayerInfo` | `HideLayersNotInCurrentView`, `IsScaleDriven`, `LayerView`, `LegendElements`, `Opacity`, `Ready`, `RespectLayerVisibility`, `Scale`, `SublayerIds`, `Title`, `Version` |
| `Components.AttachmentsOrderByInfo` | `Field`, `Order` |
| `Components.AuthoringInfo` | `Statistics` |
| `Components.CSVLayerElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.CSVLayerElevationInfoFeatureExpressionInfo` | `Expression`, `Title` |
| `Components.CapabilitiesQueryRelated` | `SupportsCacheHint`, `SupportsCount`, `SupportsOrderBy`, `SupportsPagination` |
| `Components.CatalogFootprintLayerElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.CatalogFootprintLayerElevationInfoFeatureExpressionInfo` | `Expression` |
| `Components.ConversionPosition` | `Coordinate`, `Location` |
| `Components.DisplayFilterInfo` | `ActiveFilterId`, `Filters`, `Mode` |
| `Components.EditorWidgetVisibleElements` | `CreateFeaturesSection`, `EditFeaturesSection`, `Flow`, `LabelsToggle`, `SettingsMenu`, `Sketch`, `SnappingControls`, `SnappingControlsElements`, `TooltipsToggle`, `UndoRedoButtons` |
| `Components.ElementExpressionInfo` | `Expression`, `ReturnType`, `Title` |
| `Components.ElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.FeatureExpressionInfo` | `Expression`, `Title` |
| `Components.FeatureLayerBaseElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.FeatureLayerBaseElevationInfoFeatureExpressionInfo` | `Expression`, `Title` |
| `Components.FeatureServiceLayerInfo` | `GeometryType` |
| `Components.FeatureSnappingLayerSource` | `Enabled` |
| `Components.FeatureTableViewModel` | `IsEditing`, `RelatedTable`, `RelatedTables`, `Relationships` |
| `Components.FeaturesViewModelFetchFeaturesScreenPoint` | `X`, `Y` |
| `Components.FeaturesViewModelScreenPoint` | `X`, `Y` |
| `Components.FieldInfo` | `FieldName`, `Format`, `IsEditable`, `Label`, `StatisticType`, `StringFieldOption`, `Tooltip` |
| `Components.GeoJSONLayerElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.GeoJSONLayerElevationInfoFeatureExpressionInfo` | `Expression`, `Title` |
| `Components.Geometries.Mesh` | `VertexSpace` |
| `Components.GraphicsLayerElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.GraphicsLayerElevationInfoFeatureExpressionInfo` | `Expression`, `Title` |
| `Components.HighlightOptions` | `Name` |
| `Components.ImageryLayerView` | `PixelData` |
| `Components.LayerFloorInfo` | `FloorField` |
| `Components.Layers.TileLayer` | `TileServers` |
| `Components.Layers.WCSLayer` | `CoverageInfo` |
| `Components.OGCFeatureLayerElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.OGCFeatureLayerElevationInfoFeatureExpressionInfo` | `Expression`, `Title` |
| `Components.OrderByInfo` | `Field`, `Order`, `ValueExpression` |
| `Components.Position` | `Coordinate`, `Location` |
| `Components.RelationshipElement` | `DisplayType` |
| `Components.SceneLayerElevationInfo` | `Mode`, `Offset`, `Unit` |
| `Components.TileInfo` | `Dpi`, `Format`, `IsWrappable`, `Lods`, `Origin`, `Size`, `SpatialReference` |
| `Components.TimeInfo` | `EndField`, `FullTimeExtent`, `Interval`, `StartField`, `Stops`, `TimeZone`, `TrackIdField` |
| `Components.TrackInfo` | `Enabled`, `Fields`, `LatestObservations`, `MaxDisplayDuration`, `MaxDisplayObservationsPerTrack`, `PopupEnabled`, `PopupTemplate`, `PreviousObservations`, `TimeField`, `TrackLines` |
| `Components.TrackPartInfo` | `LabelingInfo`, `LabelsVisible`, `Renderer` |
| `Components.UniqueValueInfo` | `Label`, `Value` |
| `Components.WFSLayerElevationInfo` | `FeatureExpressionInfo`, `Mode`, `Offset`, `Unit` |
| `Components.WFSLayerElevationInfoFeatureExpressionInfo` | `Expression`, `Title` |

`FeatureFormViewModel.GetSubmittable()` and `FeaturesViewModel.GetScreenLocation()` remain, and their properties have
protected setters. `FeatureLayer.SourceJSON` and `ImageryLayer.SourceJSON` have protected setters, so read them
through `GetSourceJSON()`. `SwipeWidget.LeadingLayers` and `TrailingLayers` remain ordinary settable parameters with
no `Get*`/`Set*` method pair.

### Options that became method parameters

| V4.7 member | V5 member |
|---|---|
| `Options.FeatureFormViewModelValidateContingencyConstraintsOptions` | `Components.FeatureFormViewModel.ValidateContingencyConstraints(values, includeIncompleteViolations)` |
| `Options.FeatureFormViewModelValidateContingencyConstraintsOptions.IncludeIncompleteViolations.get` | `Components.FeatureFormViewModel.ValidateContingencyConstraints(values, includeIncompleteViolations)` |
| `Options.FeatureFormViewModelValidateContingencyConstraintsOptions.IncludeIncompleteViolations.set` | `Components.FeatureFormViewModel.ValidateContingencyConstraints(values, includeIncompleteViolations)` |
| `Options.SlideUpdateFromOptions` | `Model.Slide.UpdateFrom(view, screenshot)` |
| `Options.WorkflowPreviousOptions` | `Model.CreateFeaturesWorkflow.Previous(cancelCurrentStep)` |
| `Options.WorkflowPreviousOptions.CancelCurrentStep.get` | `Model.CreateFeaturesWorkflow.Previous(cancelCurrentStep)` |
| `Options.WorkflowPreviousOptions.CancelCurrentStep.set` | `Model.CreateFeaturesWorkflow.Previous(cancelCurrentStep)` |

<!-- generated tables end -->

### Removed symbols

3,522 V4.7 symbols have no V5 counterpart and no entry elsewhere in this guide. The complete list, grouped by V4.7 type, is in [`V5-Removed-Symbols.md`](V5-Removed-Symbols.md).

That count is public symbols from the 4.7 Core and Pro packages, where a property's getter and setter count as two.
It leaves out the compiler-generated members of removed record types, such as `Equals`, `ToString`, and
`Deconstruct`, because the record's own entry covers them.

| Why it is gone | Symbols | What to do |
|---|---:|---|
| ArcGIS 5.1 no longer declares the member on that type | 950 | Drop the call. If ArcGIS moved the concept, the V5 type that wraps the new ArcGIS shape is the replacement. |
| ArcGIS 5.1 deprecates the member | 45 | Use the replacement the ArcGIS 5.1 documentation names. |
| GeoBlazor-only member with no ArcGIS counterpart, such as generated `Register`/`Unregister` child-component plumbing and constructors of removed types | 2,527 | Check the list for any your code calls. |

## Building GeoBlazor from source

This section only applies if you build the library from its repository. The MSBuild property `CoreVersion` is now
`GeoBlazorVersion`, and the projects, solution, and test projects drop `Core` from their names
(`dymaptic.GeoBlazor.slnx`, `src/dymaptic.GeoBlazor`, `test/dymaptic.GeoBlazor.Test.*`). Building with the .NET 11 SDK
works; the ESBuild restore used to fail with `MSB4027`.
