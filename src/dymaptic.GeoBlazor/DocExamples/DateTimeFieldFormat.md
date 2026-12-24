## Date and time field format

<!-- key: dymaptic.GeoBlazor.Components.DateTimeFieldFormat#class:DateTimeFieldFormat#1 hash: 6692699a51a21858 -->

```razor
<FeatureLayer Url="https://services.arcgis.com/V6ZHFr6zdgNZuVG0/arcgis/rest/services/IncidentsReport/FeatureServer/0">
    @* ArcGIS builds the format, wraps it in a FieldConfiguration, then passes an array to the layer.
       GeoBlazor renders the field configuration as a child and the format inside it. *@
    <FieldConfiguration Name="pollsclose" Alias="Polls close">
        <DateTimeFieldFormat DateStyle="DateTimeFieldFormatStyle.Medium"
                             TimeStyle="DateTimeFieldFormatStyle.Short"
                             Hour12="Hour12.Never" />
    </FieldConfiguration>
</FeatureLayer>
```
