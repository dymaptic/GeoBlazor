## Calculate errors

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:CalculateErrors.Output#1 hash: 844a374e02340427 -->

```csharp
// Calculate the errors for a transformation
var transformation = new Transformation();
ErrorResult? errors = await transformation.CalculateErrors(inputPoints, outputPoints);
// Example returned object properties: errors.Rms, errors.ErrorsOut
```

## Flip X coordinates

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:FlipX.X1#1 hash: 2f1f012e63853931 -->

```csharp
// Flip the x-coordinates of a geometry on the vertical axis
var transform = new Transformation();
await transform.FlipX(0, 10);
var result = await affineTransformOperator.Execute(polygon, transform);

// Flip the x-coordinates of a geometry on the vertical axis centered at the geometry's center
var centerX = polygon.Extent.Center.X;
await transform.FlipX(centerX, centerX);
var result2 = await affineTransformOperator.Execute(polygon, transform);
```

## Flip Y coordinates

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:FlipY.Y1#1 hash: 38268ba2e08b0fdd -->

```csharp
// Flip the y-coordinates of a geometry on the horizontal axis
var transformation = new Transformation();
await transformation.FlipY(0, 10);
var result = await affineTransformOperator.Execute(polygon, transform);

// Flip the y-coordinates of a geometry on the horizontal axis centered at the geometry's center
var centerY = polygon.Extent.Center.Y;
await transform.FlipY(centerY, centerY);
var result2 = await affineTransformOperator.Execute(polygon, transform);
```

## Initialize from control points

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:InitializeFromControlPoints.InverseOut#1 hash: 0cf8161a13c655f4 -->

```csharp
// Initialize a transformation from control points
var transformation = new Transformation();
await transformation.InitializeFromControlPoints(
    TransformationType.Conformal,
    inputPoints,
    outputPoints
);
```

## Rotate

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:Rotate.RotationY#1 hash: f55bc9c5c33de60e -->

```csharp
// Rotate a geometry by 90 degrees
var transformation = new Transformation();
await transformation.Rotate(90, 0, 0);
var result = await affineTransformOperator.Execute(polygon, transform);
```

## Scale

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:Scale.Y#1 hash: ce7519b1794584e1 -->

```csharp
// Scale a geometry by 2x in both dimensions
var transformation = new Transformation();
await transformation.Scale(2, 2);
var result = await affineTransformOperator.Execute(polygon, transform);
```

## Shear

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:Shear.ProportionY#1 hash: a954db5fedbd7749 -->

```csharp
// Shear a geometry
var transformation = new Transformation();
await transformation.Shear(0.5, 0.5);
var result = await affineTransformOperator.Execute(polygon, transform);
```

## Shift

<!-- key: dymaptic.GeoBlazor.Components.Transformation#parameter:Shift.Y#1 hash: 8330d1e9340f3b9d -->

```csharp
// Shift the coordinates of a geometry by x=5, y=2
var transformation = new Transformation();
await transformation.Shift(5, 2);
var result = await affineTransformOperator.Execute(polygon, transform);
```
