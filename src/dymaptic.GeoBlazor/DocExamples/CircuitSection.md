## Section with start and stop locations

<!-- key: dymaptic.GeoBlazor.Components.CircuitSection#class:CircuitSection#1 hash: 50a8e6fe6c130c59 -->

```csharp
var startLocation = new CircuitLocation(
    sourceId: 20,
    globalId: "{728C3E4A-DA4B-4766-9CA5-AF19B9E3F89C}",
    firstUnit: 1,
    lastUnit: 1);

var stopLocation = new CircuitLocation(
    sourceId: 20,
    globalId: "{0E3D7C20-E74D-482F-AE40-4319BCF0EA74}",
    firstUnit: 1,
    lastUnit: 1);

// ArcGIS autocasts "physical" to a section type. GeoBlazor has it as the CircuitType enum.
var section = new CircuitSection
{
    SectionId = 1,
    SectionType = CircuitType.Physical,
    StartLocation = startLocation,
    StopLocation = stopLocation
};
```

## Section defined by its subcircuit

<!-- key: dymaptic.GeoBlazor.Components.CircuitSection#class:CircuitSection#2 hash: d4924b005a888fdd -->

```csharp
// ArcGIS autocasts state to a SubcircuitState.
var section = new CircuitSection
{
    SectionId = 1,
    SectionType = CircuitType.Physical,
    Subcircuit = new Subcircuit(name: "SUBCIRCUITVALUE1", state: SubcircuitState.Available)
};
```

## Section with only an id

<!-- key: dymaptic.GeoBlazor.Components.CircuitSection#class:CircuitSection#3 hash: 87aaf025785dfe69 -->

```csharp
// SectionId is the constructor's first parameter.
var section = new CircuitSection(sectionId: 1);
```
