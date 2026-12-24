## Initialize and change version

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#class:VersionManagementService#1 hash: dfeb8dbe02573116 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");

var layer1 = new FeatureLayer(
    "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/FeatureServer/12");
var layer2 = new FeatureLayer(
    "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/FeatureServer/13");
var layers = new[] { layer1, layer2 };

// The VersionManagementService must be loaded before any methods can be called
await versionManagementService.Load();

// Change the version of two layers
await versionManagementService.ChangeVersion(
    layers,
    new VersionIdentifier(
        Guid: "{13DEDC17-5867-4DBC-9855-0736C4C57162}",
        Name: "sde.DEFAULT"),
    new VersionIdentifier(
        Guid: "{422D1B63-D795-4478-A4B1-AD6109377074}",
        Name: "admin.version"));
```

## AlterVersion

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:AlterVersion.Props#1 hash: 8fe1ca8bb50985fb -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

bool? result = await versionManagementService.AlterVersion(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"),
    new AlterVersionParameters(
        VersionName: "versionName",
        OwnerName: "newOwner",
        Description: "newDescription",
        Access: AccessType.Public));
```

## ChangeVersion with VersionIdentifiers

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:ChangeVersion.ToVersion#1 hash: d574903c90f0c0c5 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");

var layer1 = new FeatureLayer(
    "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Wildfire/FeatureServer/12");
var layer2 = new FeatureLayer(
    "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Wildfire/FeatureServer/13");
var layers = new[] { layer1, layer2 };

await versionManagementService.Load();

await versionManagementService.ChangeVersion(
    layers,
    new VersionIdentifier(
        Name: "sde.DEFAULT",
        Guid: "{13DEDC17-5867-4DBC-9855-0736C4C57162}"),
    new VersionIdentifier(
        Name: "admin.version",
        Guid: "{422D1B63-D795-4478-A4B1-AD6109377074}"));
```

## CreateVersion

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:CreateVersion.Props#1 hash: 603d4d391215aa5d -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

VersionInfoExtended? version = await versionManagementService.CreateVersion(
    new CreateVersionParameters(
        VersionName: "versionName",
        Description: "description",
        Access: AccessType.Public));
```

## DeleteVersion

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:DeleteVersion.VersionIdentifier#1 hash: 474380e544e9f917 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.DeleteVersion(
    new VersionIdentifier(
        Name: "versionName",
        Guid: "{422D1B63-D795-4478-A4B1-AD6109377075}"));
```

## GetVersionInfoExtended

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:GetVersionInfoExtended.VersionIdentifier#1 hash: 628e7e8ab33a05ba -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

VersionInfoExtended? version = await versionManagementService.GetVersionInfoExtended(
    new VersionIdentifier(
        Guid: "{422D1B63-D795-4478-A4B1-AD6109377075}",
        Name: "versionName"));
```

## GetVersionInfos

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:GetVersionInfos.Props#1 hash: e4ec0e8e07b54d99 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

VersionInfo[]? versions = await versionManagementService.GetVersionInfos(
    new GetVersionInfosParameters(
        OwnerFilter: "publisher1",
        IncludeHidden: true));
```

## Post

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:Post.VersionIdentifier#1 hash: d508f9004f124318 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

PostResult? postResult = await versionManagementService.Post(
    new VersionIdentifier(
        Guid: "{422D1B63-D795-4478-A4B1-AD6109377075}",
        Name: "versionName"));
```

## Reconcile

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:Reconcile.Props#1 hash: f11c48afbbea7700 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

ReconcileResult? reconcileResult = await versionManagementService.Reconcile(
    new VersionIdentifier(
        Guid: "{422D1B63-D795-4478-A4B1-AD6109377075}",
        Name: "versionName"),
    new ReconcileParameters(
        AbortIfConflicts: true,
        ConflictDetection: DetectionType.ByObject,
        WithPost: false));
```

## StartEditing

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StartEditing.VersionIdentifier#1 hash: fec7c439222ae934 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StartEditing(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"));
```

## StartEditingWithResult

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StartEditingWithResult.VersionIdentifier#1 hash: d277f63c17dcfd41 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StartEditingWithResult(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"));
```

## StartReading

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StartReading.VersionIdentifier#1 hash: 87238725500e7f43 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StartReading(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"));
```

## StartReadingWithResult

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StartReadingWithResult.VersionIdentifier#1 hash: 0b8b6277ff19ce5b -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StartReadingWithResult(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"));
```

## StopEditing

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StopEditing.SaveEdits#1 hash: 01d2ad9172d9c4a7 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StopEditing(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"),
    saveEdits: true);
```

## StopEditingWithResult

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StopEditingWithResult.SaveEdits#1 hash: 32a1f53f77cd6422 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StopEditingWithResult(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"),
    saveEdits: true);
```

## StopReading

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StopReading.VersionIdentifier#1 hash: 3bd1ea87f19b6404 -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StopReading(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"));
```

## StopReadingWithResult

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:StopReadingWithResult.VersionIdentifier#1 hash: c5e6b0730e4753ed -->

```csharp
var versionManagementService = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");
await versionManagementService.Load();

await versionManagementService.StopReadingWithResult(
    new VersionIdentifier(
        Name: "newVersion",
        Guid: "{49C6AC87-CDA8-46D4-A79B-449105981209}"));
```

## Change version with a result

<!-- key: dymaptic.GeoBlazor.Components.VersionManagementService#parameter:ChangeVersionWithResult.ToVersion#1 hash: 402871c25f370d41 -->

```csharp
// ArcGIS wires the layers up with utils.createVersionAdapters before changeVersionWithResult.
// GeoBlazor's ChangeVersion takes the layers directly and returns whether the switch succeeded.
var service = new VersionManagementService(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/TestService/VersionManagementServer");

var layer1 = new FeatureLayer(
    url: "https://sampleserver6.arcgisonline.com/arcgis/rest/services/Wildfire/FeatureServer/12");

var fromVersion = new VersionIdentifier(Name: "sde.DEFAULT");
var toVersion = new VersionIdentifier(Name: "user1.edit");

bool? changed = await service.ChangeVersion([layer1], fromVersion, toVersion);
```
