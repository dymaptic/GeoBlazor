## Step from a well known id

<!-- key: dymaptic.GeoBlazor.Model.GeographicTransformationStep#property:Wkid#1 hash: ba5bbc89a4d7fc02 -->

```csharp
// ArcGIS: new GeographicTransformationStep({ wkid: 108106 }).
GeographicTransformationStep geoStep = new(Wkid: 108106);

// A transformation applies its steps in order.
GeographicTransformation transformation = new() { Steps = [geoStep] };
```

## Step from a well known text

<!-- key: dymaptic.GeoBlazor.Model.GeographicTransformationStep#property:Wkt#1 hash: d17aca89d6261765 -->

```csharp
// ArcGIS: new GeographicTransformationStep({ wkt }). GeoBlazor takes the same well known text.
string wkt = "GEOGTRAN[\"NAD_1927_To_WGS_1984_1\",GEOGCS[\"GCS_North_American_1927\",DATUM[\"D_North_American_1927\",SPHEROID[\"Clarke_1866\",6378206.4,294.9786982]],PRIMEM[\"Greenwich\",0.0],UNIT[\"Degree\",0.0174532925199433]],GEOGCS[\"GCS_WGS_1984\",DATUM[\"D_WGS_1984\",SPHEROID[\"WGS_1984\",6378137.0,298.257223563]],PRIMEM[\"Greenwich\",0.0],UNIT[\"Degree\",0.0174532925199433]],METHOD[\"Geocentric_Translation\"],PARAMETER[\"X_Axis_Translation\",-3.0],PARAMETER[\"Y_Axis_Translation\",142.0],PARAMETER[\"Z_Axis_Translation\",183.0]]";

GeographicTransformationStep geoStep = new(Wkt: wkt);
```

## Inverse of a step

<!-- key: dymaptic.GeoBlazor.Model.GeographicTransformationStep#method:GetInverse#1 hash: 663a67cecf69b727 -->

```csharp
// ArcGIS: geoStep.getInverse(). GeoBlazor's GetInverse is asynchronous and returns the reversed step.
GeographicTransformationStep geoStep = new(Wkid: 108106);

GeographicTransformationStep? inverse = await geoStep.GetInverse();
```
