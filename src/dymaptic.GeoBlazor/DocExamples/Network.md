## Load a utility network from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Network#parameter:FromPortalItem.parameters#1 hash: 7031615d56893bed -->

```csharp
// ArcGIS: UtilityNetwork.fromPortalItem(item), then load(). GeoBlazor takes the portal item's
// service in the Network constructor and has the same awaited load.
var item = new PortalItem(portalItemId: "77c7ae75eb3e4e08a7ad98cb37fefe88");

var utilityNetwork = new Network(layerUrl: item.Url);
await utilityNetwork.Load();

LoadStatus? loadStatus = utilityNetwork.LoadStatus;
```

## Query named trace configurations by global id

<!-- key: dymaptic.GeoBlazor.Components.Network#parameter:QueryNamedTraceConfigurations.Options#1 hash: 605f2bb2bd3d799c -->

```csharp
// ArcGIS: queryNamedTraceConfigurations({ globalIds: […] }).
var query = new QueryNamedTraceConfigurationsParameters(
    GlobalIds: ["5dbb5a13-ab2f-452d-bfcb-6f98154ccb9d", "cf568e46-f200-486c-adb1-d008a3da0ed1"]);

NamedTraceConfiguration[]? namedTraceConfigurations =
    await utilityNetwork.QueryNamedTraceConfigurations(query);
```

## Query every named trace configuration

<!-- key: dymaptic.GeoBlazor.Components.Network#parameter:QueryNamedTraceConfigurations.Options#2 hash: 92eab151414366e7 -->

```csharp
// ArcGIS: queryNamedTraceConfigurations({}) returns them all.
NamedTraceConfiguration[]? namedTraceConfigurations =
    await utilityNetwork.QueryNamedTraceConfigurations(new QueryNamedTraceConfigurationsParameters());
```

## Submit a topology validation job

<!-- key: dymaptic.GeoBlazor.Components.Network#parameter:SubmitTopologyValidationJob.Options#1 hash: 014428e07bcd0d88 -->

```csharp
// ArcGIS: submitTopologyValidationJob({ validateArea, validationType, validationSet }).
// GeoBlazor takes the same parts in a typed properties record.
// ValidateTopologyProperties takes the validate area as JSON text.
const string validateArea = """
    {"xmin":470789.0888,"ymin":3597733.2051,"xmax":531454.2759999996,"ymax":3639864.802100001,
     "spatialReference":{"wkid":26911,"latestWkid":26911}}
    """;

var validationSet = new ValidationSetItemJSON(
    GlobalIds: ["{7865BAA6-ED9C-4346-9F72-894A49E10C73}"],
    SourceId: 4134325151);

TopologyValidationJobInfo? validationResult = await network.SubmitTopologyValidationJob(
    new ValidateTopologyProperties(
        ValidateArea: validateArea,
        ValidationType: ValidationType.Rebuild,
        ValidationSet: [validationSet]));
```

## Validate the network topology

<!-- key: dymaptic.GeoBlazor.Components.Network#parameter:ValidateTopology.Options#1 hash: f56699bb5993ded6 -->

```csharp
// ArcGIS: validateTopology({ validateArea: extent }).
const string validateArea = """
    {"xmin":470789.0888,"ymin":3597733.2051,"xmax":531454.2759999996,"ymax":3639864.802100001,
     "spatialReference":{"wkid":26911,"latestWkid":26911}}
    """;

ValidateNetworkTopologyResult? result = await network.ValidateTopology(
    new ValidateTopologyProperties(ValidateArea: validateArea));
```

## Read the network system layers

<!-- key: dymaptic.GeoBlazor.Components.Network#property:NetworkSystemLayers#1 hash: bf47d8beb850c26a -->

```csharp
// ArcGIS reads utilityNetwork.networkSystemLayers after load(); GeoBlazor has the same record.
await utilityNetwork.Load();

long? dirtyAreasLayerId = utilityNetwork.NetworkSystemLayers?.DirtyAreasLayerId;
string? dirtyAreasLayerUrl = utilityNetwork.NetworkSystemLayers?.DirtyAreasLayerUrl;
```
