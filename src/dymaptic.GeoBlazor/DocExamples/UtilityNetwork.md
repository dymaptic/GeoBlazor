## From WebMap portal item

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetwork#class:UtilityNetwork#1 hash: 430aef657ce43687 -->

```razor
@* ArcGIS: esriConfig.portalUrl is a global setting. GeoBlazor: configure portal URL in appsettings or service registration. *@
<MapView>
    <WebMap @ref="_webMap">
        <PortalItem PortalItemId="webmapID" />
    </WebMap>
</MapView>

@code {
    private WebMap? _webMap;
    private UtilityNetwork? _utilityNetwork;

    protected override async Task OnAfterRenderAsync(bool firstRender)
    {
        if (firstRender && _webMap is not null)
        {
            await _webMap.Load();
            var utilityNetworks = await _webMap.GetUtilityNetworks();
            if (utilityNetworks?.Count > 0)
            {
                _utilityNetwork = utilityNetworks[0];
                await _utilityNetwork.Load();
            }
        }
    }
}
```

## From layer URL

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetwork#class:UtilityNetwork#2 hash: 05daff17002defe6 -->

```csharp
var utilityNetwork = new UtilityNetwork(
    layerUrl: "https://hostName.com/server/rest/services/Test/FeatureServer/17");
await utilityNetwork.Load();
```

## CanAddAssociation

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetwork#parameter:CanAddAssociation.Association#1 hash: 3654a1980a3cbbb9 -->

```csharp
var utilityNetwork = new UtilityNetwork(
    layerUrl: "https://hostName.com/server/rest/services/Test/FeatureServer/17");
await utilityNetwork.Load();

var association = new Association(
    GlobalId: "{88355CB3-B011-4715-BB90-047B8C7ABF48}",
    FromNetworkElement: new NetworkElement(
        globalId: "{09B7A0F9-811D-4CCF-95A9-D1995D44C631}",
        networkSourceId: 8,
        terminalId: 1,
        assetGroupCode: 1,
        assetTypeCode: 1),
    ToNetworkElement: new NetworkElement(
        globalId: "{86DD4700-4D1B-4872-93CD-68783F7996B6}",
        networkSourceId: 10,
        terminalId: 1,
        assetGroupCode: 2,
        assetTypeCode: 2),
    AssociationType: AssociationType.Attachment);

bool? isValidAssociation = await utilityNetwork.CanAddAssociation(association);
```

## GenerateAddAssociations

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetwork#parameter:GenerateAddAssociations.Associations#1 hash: ea44c4e0b6fada5f -->

```csharp
var utilityNetwork = new UtilityNetwork(
    layerUrl: "https://hostName.com/server/rest/services/Test/FeatureServer/17");
await utilityNetwork.Load();

var association = new Association(
    GlobalId: "{88355CB3-B011-4715-BB90-047B8C7ABF48}",
    FromNetworkElement: new NetworkElement(
        globalId: "{09B7A0F9-811D-4CCF-95A9-D1995D44C631}",
        networkSourceId: 8,
        terminalId: 1,
        assetGroupCode: 1,
        assetTypeCode: 1),
    ToNetworkElement: new NetworkElement(
        globalId: "{86DD4700-4D1B-4872-93CD-68783F7996B6}",
        networkSourceId: 10,
        terminalId: 1,
        assetGroupCode: 2,
        assetTypeCode: 2),
    AssociationType: AssociationType.Attachment);

bool? isValidAssociation = await utilityNetwork.CanAddAssociation(association);
ServiceEdits? generatedAssociations = await utilityNetwork.GenerateAddAssociations([association]);

var featureService = new FeatureService(
    url: "https://hostName.com/server/rest/services/Test/FeatureServer");

await featureService.ApplyEdits(
    [generatedAssociations!],
    new ServiceEditOptions(
        GdbVersion: "unadmin.testVersion",
        GlobalIdUsed: false,
        HonorSequenceOfEdits: false,
        UsePreviousEditMoment: false));
```

## GenerateDeleteAssociations

<!-- key: dymaptic.GeoBlazor.Components.UtilityNetwork#parameter:GenerateDeleteAssociations.Associations#1 hash: 55287b43c894a373 -->

```csharp
var utilityNetwork = new UtilityNetwork(
    layerUrl: "https://hostName.com/server/rest/services/Test/FeatureServer/17");
await utilityNetwork.Load();

var association = new Association(
    GlobalId: "{323FF251-A5FC-4665-97A3-D78615C3DD21}");

ServiceEdits? generatedDeleteAssociations = await utilityNetwork.GenerateDeleteAssociations([association]);

var featureService = new FeatureService(
    url: "https://hostName.com/server/rest/services/Test/FeatureServer");

await featureService.ApplyEdits(
    [generatedDeleteAssociations!],
    new ServiceEditOptions(
        GdbVersion: "unadmin.testVersion",
        GlobalIdUsed: true, // globalIdUsed must be true when deleting associations
        HonorSequenceOfEdits: false,
        UsePreviousEditMoment: false));
```
