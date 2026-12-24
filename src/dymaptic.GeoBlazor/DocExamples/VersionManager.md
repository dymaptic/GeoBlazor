## Create a version manager

<!-- key: dymaptic.GeoBlazor.Components.VersionManager#class:VersionManager#1 hash: d8ba9107545c9ccf -->

```csharp
// GeoBlazor: VersionManager is created and waits for ready state.
var versionManager = new VersionManager();

// Wait for the State property to be ready before operations.
while (await versionManager.GetState() != VersionManagerState.Ready)
{
    await Task.Delay(100);
}
```

## Alter version properties

<!-- key: dymaptic.GeoBlazor.Components.VersionManager#parameter:AlterVersion.Parameters#1 hash: 5637b071ab4593c9 -->

```csharp
// GeoBlazor: AlterVersion updates version metadata.
var existingVersion = new VersionInfo(
    VersionIdentifier: new VersionIdentifier(Guid: "{GUID}", Name: "myVersion")
);

await versionManager.AlterVersion(
    featureServerUrl: "https://myHostName.domain.com/arcgis/rest/services/TestService_11_2/FeatureServer/0",
    versionIdentifier: new VersionIdentifier
    {
        Guid = existingVersion.VersionIdentifier.Guid,
        Name = existingVersion.VersionIdentifier.Name
    },
    versionName: "updatedVersionName"
);
```

## Change to a different version

<!-- key: dymaptic.GeoBlazor.Components.VersionManager#parameter:ChangeVersion.ToVersionGuid#1 hash: b751a1e362839910 -->

```csharp
// GeoBlazor: ChangeVersion switches the active version.
await versionManager.ChangeVersion(
    "https://myHostName.domain.com/arcgis/rest/services/TestService_11_2/FeatureServer/0",
    "incomingVersionName",
    "incomingVersionGuid"
);
```

## Create a new version

<!-- key: dymaptic.GeoBlazor.Components.VersionManager#parameter:CreateVersion.Parameters#1 hash: 0b23974b85b53dae -->

```csharp
// GeoBlazor: CreateVersion creates a new version with specified properties.
await versionManager.CreateVersion(
    featureServerUrl: "https://myHostName.domain.com/arcgis/rest/services/TestService_11_2/FeatureServer/0",
    versionName: "NewVersionName",
    access: AccessType.Public,
    description: "New Version Description"
);
```

## Delete a version

<!-- key: dymaptic.GeoBlazor.Components.VersionManager#parameter:DeleteVersion.VersionGuid#1 hash: e5ec615973be0d10 -->

```csharp
// GeoBlazor: DeleteVersion removes a version by its GUID.
await versionManager.DeleteVersion(
    "https://myHostName.domain.com/arcgis/rest/services/TestService_11_2/FeatureServer/0",
    "versionName",
    "{45A4CF5B-69FB-4D94-96F7-25F92EB4C0EC}"
);
```
