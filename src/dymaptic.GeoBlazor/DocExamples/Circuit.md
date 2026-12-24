## Circuit with start and stop locations

<!-- key: dymaptic.GeoBlazor.Components.Circuit#class:Circuit#1 hash: a5d395f7a4184921 -->

```csharp
var startLocation = new CircuitLocation(
    sourceId: 20,
    globalId: "{665803BB-258E-4BAE-A5B2-27DBD8A83C30}",
    firstUnit: 1,
    lastUnit: 1);

var stopLocation = new CircuitLocation(
    sourceId: 20,
    globalId: "{58CB492A-1992-4518-A60F-6119B1317E89}",
    firstUnit: 1,
    lastUnit: 1);

// ArcGIS autocasts "physical" to a circuit type. GeoBlazor has it as the CircuitType enum.
var circuit = new Circuit
{
    Name = "FIRSTCIRCUIT",
    CircuitType = CircuitType.Physical,
    StartLocation = startLocation,
    StopLocation = stopLocation
};
```

## Sectioned circuit

<!-- key: dymaptic.GeoBlazor.Components.Circuit#class:Circuit#2 hash: 21bc592b242d4418 -->

```csharp
var sectionOne = new CircuitSection(sectionId: 1, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE1"));
var sectionTwo = new CircuitSection(sectionId: 2, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE2"));
var sectionThree = new CircuitSection(sectionId: 3, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE3"));
var sectionFour = new CircuitSection(sectionId: 4, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE4"));

// ArcGIS keeps the section graph in a Map of section to child sections. GeoBlazor takes the same
// graph as a dictionary keyed by the section itself.
var circuit = new Circuit
{
    Name = "TESTCIRCUIT",
    Sections = new Dictionary<CircuitSection, IReadOnlyList<CircuitSection>>
    {
        [sectionOne] = [sectionTwo, sectionThree],
        [sectionTwo] = [sectionFour],
        [sectionThree] = [sectionFour],
        [sectionFour] = []
    }
};
```

## Circuit with only a name

<!-- key: dymaptic.GeoBlazor.Components.Circuit#class:Circuit#3 hash: 383dbbdd64ce3b14 -->

```csharp
// ArcGIS: new Circuit({ name: "TESTCIRCUIT" }). The name is the constructor's second parameter.
var circuit = new Circuit(name: "TESTCIRCUIT");
```

## Circuit with an empty section graph

<!-- key: dymaptic.GeoBlazor.Components.Circuit#class:Circuit#4 hash: 6fbe498037292ea4 -->

```csharp
// ArcGIS passes an empty Map; GeoBlazor passes an empty dictionary.
var circuit = new Circuit(
    name: "TESTCIRCUIT",
    sections: new Dictionary<CircuitSection, IReadOnlyList<CircuitSection>>());
```

## Sections as section ids

<!-- key: dymaptic.GeoBlazor.Components.Circuit#property:Sections#1 hash: 0dea235d60bf3c58 -->

```csharp
// ArcGIS serializes sections as { "1": [2, 3], … }: a section id mapped to its child section ids.
// GeoBlazor keys the dictionary by CircuitSection, so the same graph needs the sections themselves.
var sectionOne = new CircuitSection(sectionId: 1);
var sectionTwo = new CircuitSection(sectionId: 2);
var sectionThree = new CircuitSection(sectionId: 3);
var sectionFour = new CircuitSection(sectionId: 4);

var circuit = new Circuit
{
    Name = "TESTCIRCUIT",
    Sections = new Dictionary<CircuitSection, IReadOnlyList<CircuitSection>>
    {
        [sectionOne] = [sectionTwo, sectionThree],
        [sectionTwo] = [sectionFour],
        [sectionThree] = [sectionFour],
        [sectionFour] = []
    }
};
```

## Sections built from four subcircuits

<!-- key: dymaptic.GeoBlazor.Components.Circuit#property:Sections#3 hash: dc52a1338f1cde41 -->

```csharp
var sectionOne = new CircuitSection(sectionId: 1, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE1"));
var sectionTwo = new CircuitSection(sectionId: 2, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE2"));
var sectionThree = new CircuitSection(sectionId: 3, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE3"));
var sectionFour = new CircuitSection(sectionId: 4, subcircuit: new Subcircuit(name: "SUBCIRCUITVALUE4"));

// ArcGIS builds a Map([[section, [children]], …]). GeoBlazor sets the same pairs as dictionary entries.
var circuit = new Circuit
{
    Name = "TESTCIRCUIT",
    Sections = new Dictionary<CircuitSection, IReadOnlyList<CircuitSection>>
    {
        [sectionOne] = [sectionTwo, sectionThree],
        [sectionTwo] = [sectionFour],
        [sectionThree] = [sectionFour],
        [sectionFour] = []
    }
};
```
