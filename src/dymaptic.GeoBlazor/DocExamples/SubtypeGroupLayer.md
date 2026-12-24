## Subtype group layer from a feature service

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#class:SubtypeGroupLayer#1 hash: 4632a2603c6327e5 -->

```razor
@* ArcGIS loads the class with $arcgis.import(); GeoBlazor's component is already there. *@
<MapView Longitude="-88.16" Latitude="41.75" Zoom="14">
    <Map>
        <SubtypeGroupLayer Url="https://sampleserver7.arcgisonline.com/server/rest/services/UtilityNetwork/NapervilleElectric/FeatureServer/0" />
    </Map>
</MapView>
```

## Subtype group layer from a portal item

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#class:SubtypeGroupLayer#2 hash: cf8f49c49f4dd267 -->

```razor
<MapView Longitude="-88.16" Latitude="41.75" Zoom="14">
    <Map>
        <SubtypeGroupLayer>
            <PortalItem PortalItemId="8444e275037549c1acab02d2626daae" />
        </SubtypeGroupLayer>
    </Map>
</MapView>
```

## Chosen subtype sublayers, each with its own renderer

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#class:SubtypeGroupLayer#3 hash: f2c610629c96ba80 -->

```razor
@* ArcGIS passes an array of sublayer specifications; GeoBlazor renders each as a SubtypeSublayer child. *@
<SubtypeGroupLayer Url="https://sampleserver7.arcgisonline.com/server/rest/services/UtilityNetwork/NapervilleElectric/FeatureServer/0">
    <SubtypeSublayer SubtypeCode="12" Visible="true">
        <SimpleRenderer>
            <SimpleMarkerSymbol Color="@(new MapColor(120, 120, 120))" Size="6" />
        </SimpleRenderer>
    </SubtypeSublayer>
    <SubtypeSublayer SubtypeCode="14" Visible="false">
        <ClassBreaksRenderer Field="SUBTYPECD" />
    </SubtypeSublayer>
    <SubtypeSublayer SubtypeCode="16" Visible="true">
        <ClassBreaksRenderer Field="SUBTYPECD" />
        <PopupTemplate Title="Subtype 16" />
    </SubtypeSublayer>
</SubtypeGroupLayer>
```

## Only one subtype sublayer included

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#property:Sublayers#1 hash: bfa006f714649c81 -->

```razor
<SubtypeGroupLayer Url="https://sampleserver7.arcgisonline.com/server/rest/services/UtilityNetwork/NapervilleElectric/FeatureServer/0">
    @* Listing a single sublayer leaves every other subtype out of the layer. *@
    <SubtypeSublayer SubtypeCode="0" Visible="true">
        <SimpleRenderer>
            <SimpleMarkerSymbol Style="SimpleMarkerSymbolStyle.Circle"
                                Color="@(new MapColor(120, 120, 120, 255))"
                                Size="6" />
        </SimpleRenderer>
    </SubtypeSublayer>
</SubtypeGroupLayer>
```

## Load every sublayer, ignoring failures

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#method:LoadAll#1 hash: 55c4cc31659eef43 -->

```csharp
// ArcGIS: loadAll().catch(ignore).then(…). GeoBlazor throws when a sublayer fails to load.
try
{
    await subtypeGroupLayer.LoadAll();
    Console.WriteLine("All loaded");
}
catch (Exception)
{
    // Ignore any failed sublayers.
}
```

## Find a sublayer by subtype code

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#parameter:FindSublayerForSubtypeCode.SubtypeCode#1 hash: 6cfc65faa7cd0f27 -->

```csharp
double subtypeCode = 5;

// ArcGIS returns the sublayer synchronously; GeoBlazor awaits it.
SubtypeSublayer? subtypeSublayer = await subtypeGroupLayer.FindSublayerForSubtypeCode(subtypeCode);

if (subtypeSublayer is not null)
{
    await subtypeSublayer.SetRenderer(new SimpleRenderer
    {
        Symbol = new SimpleMarkerSymbol
        {
            Color = new MapColor("#ffffff"),
            Size = 12,
            Outline = new Outline(color: new MapColor("#000000"), width: 1)
        }
    });
}
```

## Field schema for a subtype sublayer

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#property:Fields#1 hash: 6f493b84e308931d -->

```razor
@* The object id field is taken from the fields, so no ObjectIdField is set here. *@
<SubtypeSublayer SubtypeCode="14">
    <Field Name="ObjectID" Alias="ObjectID" Type="FieldType.Oid" />
    <Field Name="description" Alias="Description" Type="FieldType.String" />
    <Field Name="title" Alias="Title" Type="FieldType.String" />
</SubtypeSublayer>
```

## Out fields: a named subset

<!-- key: dymaptic.GeoBlazor.Components.Layers.SubtypeGroupLayer#property:OutFields#2 hash: 7ed4ef907d73fec7 -->

```razor
@* These fields join the layer view's availableFields, and are what client-side queries use. *@
<SubtypeGroupLayer Url="https://sampleserver7.arcgisonline.com/server/rest/services/UtilityNetwork/NapervilleElectric/FeatureServer/0"
                   OutFields="@_fields" />

@code {
    private readonly string[] _fields = ["NAME", "POP_2010", "FIPS", "AREA"];
}
```
