## WFS layer from a GeoServer

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#class:WFSLayer#1 hash: 67fc1f1432fb9f86 -->

```razor
@* The url names the WFS service and Name the feature type inside it. *@
<MapView Longitude="-71.8" Latitude="42.3" Zoom="8">
    <Map>
        <WFSLayer Url="https://giswebservices.massgis.state.ma.us/geoserver/wfs"
                  Name="GISDATA.CENSUS1990BLOCKGROUPS_POLY" />
    </Map>
</MapView>
```

## WFS service URL

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#property:Url#1 hash: 35a612eccfdf25a1 -->

```razor
<WFSLayer Url="https://gispub4.epa.gov/arcgis/services/OAR_OAP/Snowfall_Indicators/MapServer/WFSServer" />
```

## Feature type name

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#property:Name#1 hash: abc54d00957aef4a -->

```razor
@* Name selects one feature type from the WFS service's published list. *@
<WFSLayer Url="https://giswebservices.massgis.state.ma.us/geoserver/wfs"
          Name="GISDATA.CENSUS1990BLOCKGROUPS_POLY" />
```

## Definition expression

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#property:DefinitionExpression#1 hash: 13610533625a9b8c -->

```razor
@* Shows only the Massachusetts block groups with more than 500 households. *@
<WFSLayer Url="https://giswebservices.massgis.state.ma.us/geoserver/wfs"
          Name="GISDATA.CENSUS1990BLOCKGROUPS_POLY"
          DefinitionExpression="households &gt; 500" />
```

## Namespace URI

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#property:NamespaceUri#1 hash: fe2f7710241a51b9 -->

```razor
@* The namespace URI qualifies the feature type when the service declares one. *@
<WFSLayer Url="https://giswebservices.massgis.state.ma.us/geoserver/wfs"
          Name="GISDATA.CENSUS1990BLOCKGROUPS_POLY"
          NamespaceUri="http://massgis.state.ma.us/featuretype" />
```

## BBOX custom parameter

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#property:CustomParameters#1 hash: 19152b7b04e7a7b2 -->

```csharp
// CustomParameters appends this BBOX to every request the layer makes.
var layer = new WFSLayer(url: "https://giswebservices.massgis.state.ma.us/geoserver/wfs",
    name: "GISDATA.CENSUS1990BLOCKGROUPS_POLY",
    customParameters: new Dictionary<string, object>
    {
        ["BBOX"] = "-71.16686, 42.35918, -71.03708, 42.420035, EPSG:4326"
    });
```

## CQL filter custom parameter

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#property:CustomParameters#2 hash: d8ff9ef19a386096 -->

```csharp
// A CQL filter is applied by the service, so only the matching features are fetched.
var layer = new WFSLayer(url: "https://geobretagne.fr/geoserver/ows",
    name: "ign:commune_metro",
    customParameters: new Dictionary<string, object>
    {
        ["cql_filter"] = "population > 10000"
    });
```

## Out fields: a named subset

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#property:OutFields#2 hash: 3718018c110c6288 -->

```razor
@* Only these fields come back, which is what client-side filtering and querying can then use. *@
<WFSLayer Url="https://giswebservices.massgis.state.ma.us/geoserver/wfs"
          Name="GISDATA.CENSUS1990BLOCKGROUPS_POLY"
          OutFields="@_fields" />

@code {
    private readonly string[] _fields = ["NAME", "POP_2010", "FIPS", "AREA"];
}
```

## Create and apply a popup template

<!-- key: dymaptic.GeoBlazor.Components.Layers.WFSLayer#parameter:CreatePopupTemplate.Options#1 hash: dbed28e9fc88e50a -->

```csharp
// ArcGIS: wfsLayer.createPopupTemplate() then assign popupTemplate; GeoBlazor awaits both steps.
PopupTemplate? template = await wfsLayer.CreatePopupTemplate();
await wfsLayer.SetPopupTemplate(template);
```
