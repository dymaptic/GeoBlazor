## Mesh from two components with different materials

<!-- key: dymaptic.GeoBlazor.Components.MeshComponent#class:MeshComponent#1 hash: f238e8469cd880a3 -->

```csharp
// ArcGIS autocasts each component's material; GeoBlazor builds the same two components.
var component1 = new MeshComponent(
    faces: [0, 1, 2, 3, 4, 5],
    material: new MeshMaterial(color: new MapColor("green")));

var component2 = new MeshComponent(
    faces: [6, 7, 8, 9, 10, 11],
    material: new MeshMaterial(color: new MapColor("red")),
    shading: MeshShading.Smooth);

var mesh = new Mesh();
await mesh.AddToComponents(component1, component2);
```

## Mesh component faces

<!-- key: dymaptic.GeoBlazor.Components.MeshComponent#property:Faces#1 hash: 05cca2b020b9d6a9 -->

```csharp
// Each face list indexes the mesh's vertex attributes, so two components can carry
// two different materials over the same vertices.
var redTriangle = new MeshComponent(
    faces: [0, 1, 2],
    material: new MeshMaterial(color: new MapColor("red")));

var greenTriangle = new MeshComponent(
    faces: [0, 2, 3],
    material: new MeshMaterial(color: new MapColor("green")));

await mesh.AddToComponents(redTriangle, greenTriangle);
```
