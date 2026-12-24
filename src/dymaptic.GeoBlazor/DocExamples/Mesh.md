## Mesh from vertex attributes

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Mesh#class:Mesh#2 hash: 64960afba3fc8640 -->

```csharp
// Five x, y, z vertex positions for the Louvre pyramid in Paris, and faces that index them.
var pyramidMesh = new Mesh(
    vertexAttributes: new MeshVertexAttributes(
        position:
        [
            2.336006, 48.860818, 0,
            2.336172, 48.861114, 0,
            2.335724, 48.861229, 0,
            2.335563, 48.860922, 0,
            2.335896, 48.861024, 21
        ]),
    components:
    [
        new MeshComponent(faces: [0, 4, 3, 0, 1, 4, 1, 2, 4, 2, 3, 4])
    ]);

// A mesh-3d symbol with one fill layer colors the faces.
var graphic = new Graphic(pyramidMesh,
    new MeshSymbol3D(symbolLayers:
    [
        new FillSymbol3DLayer(material: new Symbol3DFillMaterial(color: new MapColor(255, 100, 0, 0.8)))
    ]));
```

## Rotate a mesh

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Mesh#parameter:Rotate.Parameters#1 hash: 11f7a88244d71709 -->

```csharp
// 90 degrees in the horizontal plane (around z) and a 20 degree tilt around y.
Mesh? rotated = await mesh.Rotate(angleX: 0, angleY: 20, angleZ: 90);
```

## Export a mesh as GLTF

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Mesh#parameter:ToBinaryGLTF.Options#1 hash: dd183280a49ed198 -->

```csharp
// ArcGIS wraps the buffer in a Blob and downloads it. GeoBlazor returns the binary stream, so writing the file
// is the app's own step.
Stream? gltf = await mesh.ToBinaryGLTF();

await using var file = File.Create("mesh.glb");
await gltf!.CopyToAsync(file);
```

## Vertex attributes

<!-- key: dymaptic.GeoBlazor.Components.Geometries.Mesh#property:VertexAttributes#1 hash: e833c0fffd41993e -->

```csharp
// Two triangles making a square 20 units on a side. The UV coordinates cover it corner to corner.
double x = -117.2;
double y = 34.05;

var mesh = new Mesh(
    spatialReference: SpatialReference.WebMercator,
    vertexAttributes: new MeshVertexAttributes(
        position:
        [
            x - 10, y - 10, 100,
            x + 10, y - 10, 100,
            x + 10, y + 10, 100,
            x - 10, y - 10, 100,
            x + 10, y + 10, 100,
            x - 10, y + 10, 100
        ],
        uv:
        [
            0, 0, 1, 0, 1, 1,
            0, 0, 1, 1, 0, 1
        ]));
```
