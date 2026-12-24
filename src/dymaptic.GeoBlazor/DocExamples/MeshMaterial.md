## Mesh material from a color or a texture

<!-- key: dymaptic.GeoBlazor.Components.MeshMaterial#class:MeshMaterial#1 hash: e249cd993e6c86b1 -->

```csharp
// A material can carry a color.
var meshWithColor = new MeshComponent(material: new MeshMaterial(color: new MapColor("#ff00ff")));

// …or a texture, by URL or from a canvas you render in Blazor.
var meshTextureByUrl = new MeshTexture(url: "./image.png");

var boxMesh = new MeshComponent(
    material: new MeshMaterial(colorTexture: meshTextureByUrl));

// The canvas form takes the element reference instead of the canvas object.
var gradientComponent = new MeshComponent(
    material: new MeshMaterial(colorTexture: new MeshTexture(htmlData: _gradientCanvas)));
```
