## Field configurations with formats

<!-- key: dymaptic.GeoBlazor.Components.FieldConfiguration#class:FieldConfiguration#1 hash: ab201f5f0140a5ac -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WorldCities/FeatureServer/0"
              OutFields="@(new List<string> { "*" })">
    @* ArcGIS passes fieldFormat to the FieldConfiguration constructor. GeoBlazor renders the format as a child. *@
    <FieldConfiguration Name="lat" Alias="Latitude">
        <NumberFieldFormat MinimumFractionDigits="2" MaximumFractionDigits="4" UseGrouping="Grouping.Always" />
    </FieldConfiguration>
    <FieldConfiguration Name="collectionDate" Alias="Date Collected">
        <DateTimeFieldFormat DateStyle="DateTimeFieldFormatStyle.Medium"
                             TimeStyle="DateTimeFieldFormatStyle.Short"
                             Hour12="Hour12.Never" />
    </FieldConfiguration>
</FeatureLayer>
```

## Add a field configuration

<!-- key: dymaptic.GeoBlazor.Components.FieldConfiguration#class:FieldConfiguration#2 hash: 1cf24552182b2558 -->

```csharp
// ArcGIS clones the array and pushes the new configuration. GeoBlazor awaits AddToFieldConfigurations.
FieldConfiguration? existingConfig = await layer.GetFieldConfiguration("lat");

if (existingConfig is null)
{
    await layer.AddToFieldConfigurations(new FieldConfiguration("lat", "Latitude"));
}
```

## Update a field configuration

<!-- key: dymaptic.GeoBlazor.Components.FieldConfiguration#class:FieldConfiguration#3 hash: acfa7166d405aad4 -->

```csharp
// The configuration object is mutated in place, so the layer's list needs no replacement.
FieldConfiguration? existingConfig = await layer.GetFieldConfiguration("lat");

if (existingConfig is not null)
{
    await existingConfig.SetAlias("Latitude");
    await existingConfig.SetFieldFormat(
        new NumberFieldFormat(minimumFractionDigits: 2, maximumFractionDigits: 4));
}
```

## Delete a field configuration

<!-- key: dymaptic.GeoBlazor.Components.FieldConfiguration#class:FieldConfiguration#4 hash: e0b2e7eb951c491b -->

```csharp
// ArcGIS splices the array. GeoBlazor awaits RemoveFromFieldConfigurations.
FieldConfiguration? existingConfig = await layer.GetFieldConfiguration("lat");

if (existingConfig is not null)
{
    await layer.RemoveFromFieldConfigurations(existingConfig);
}
```

## Format a date field

<!-- key: dymaptic.GeoBlazor.Components.FieldConfiguration#property:FieldFormat#1 hash: d75291fa5e7fa14d -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/WorldCities/FeatureServer/0">
    @* ArcGIS autocasts fieldFormat to DateTimeFieldFormat; GeoBlazor renders it as a child. *@
    <FieldConfiguration Name="install_date" Alias="Date of Installation">
        <DateTimeFieldFormat DateStyle="DateTimeFieldFormatStyle.Short"
                             TimeStyle="DateTimeFieldFormatStyle.Medium" />
    </FieldConfiguration>
</FeatureLayer>
```
