export const protoTypeDefinitions: string = `
syntax = "proto3";
package dymaptic.GeoBlazor.Serialization;
import "google/protobuf/empty.proto";

enum CIMCalloutBaseType {
   CIMLineCallout = 0;
}
enum CIMColorRampBaseType {
   CIMFixedColorRamp = 0;
   CIMLinearContinuousColorRamp = 1;
   CIMMultipartColorRamp = 2;
}
enum CIMGeometricEffectBaseType {
   CIMGeometricEffectEnclosingPolygon = 0;
   CIMGeometricEffectArrow = 1;
   CIMGeometricEffectReverse = 2;
   CIMGeometricEffectTaperedPolygon = 3;
   CIMGeometricEffectBuffer = 4;
   CIMGeometricEffectAddControlPoints = 5;
   CIMGeometricEffectRadial = 6;
   CIMGeometricEffectCut = 7;
   CIMGeometricEffectDashes = 8;
   CIMGeometricEffectMove = 9;
   CIMGeometricEffectWave = 10;
   CIMGeometricEffectSuppress = 11;
   CIMGeometricEffectOffsetTangent = 12;
   CIMGeometricEffectLocalizerFeather = 13;
   CIMGeometricEffectOffsetHatch = 14;
   CIMGeometricEffectScale = 15;
   CIMGeometricEffectOffset = 16;
   CIMGeometricEffectJog = 17;
   CIMGeometricEffectExtension = 18;
   CIMGeometricEffectDonut = 19;
   CIMGeometricEffectRotate = 20;
   CIMGeometricEffectRegularPolygon = 21;
   CIMGeometricEffectControlMeasureLine = 22;
}
enum CIMMarkerPlacementBaseType {
   CIMMarkerPlacementOnLine = 0;
   CIMMarkerPlacementAtExtremities = 1;
   CIMMarkerPlacementAtMeasuredUnits = 2;
   CIMMarkerPlacementOnVertices = 3;
   CIMMarkerPlacementAtRatioPositions = 4;
   CIMMarkerPlacementAlongLineSameSize = 5;
   CIMMarkerPlacementAlongLineVariableSize = 6;
   CIMMarkerPlacementAlongLineRandomSize = 7;
   CIMMarkerPlacementPolygonCenter = 8;
   CIMMarkerPlacementInsidePolygon = 9;
}
enum CIMSymbolAnimationBaseType {
   CIMSymbolAnimationColor = 0;
   CIMSymbolAnimationOffset = 1;
   CIMSymbolAnimationRotation = 2;
   CIMSymbolAnimationScale = 3;
   CIMSymbolAnimationSize = 4;
   CIMSymbolAnimationTransparency = 5;
}
enum CIMSymbolBaseType {
   CIMTextSymbol = 0;
   CIMPolygonSymbol = 1;
   CIMLineSymbol = 2;
   CIMPointSymbol = 3;
}
enum CIMSymbolLayerBaseType {
   CIMMaterialSymbolLayer = 0;
   CIMSolidStroke = 1;
   CIMHatchFill = 2;
   CIMSolidFill = 3;
   CIMVectorMarker = 4;
   CIMGradientFill = 5;
   CIMPictureMarker = 6;
   CIMPictureFill = 7;
   CIMCharacterMarker = 8;
   CIMGradientStroke = 9;
   CIMPictureStroke = 10;
   CIMObjectMarker3D = 11;
}
enum DominantSizeAxis {
   Z = 0;
   X = 1;
   Y = 2;
}
enum ExternalReferenceGeometryType {
   Point = 0;
   Polyline = 1;
   Polygon = 2;
   Envelope = 3;
}
enum RotationOrder {
   XYZ = 0;
   ZXY = 1;
   YXZ = 2;
}
message ActionBase {
   string type = 1;
   string title = 2;
   string className = 3;
   bool active = 4;
   bool disabled = 5;
   bool visible = 6;
   string image = 8;
   bool value = 9;
   string actionId = 10;
   string test = 11;
   bool isNull = 1000;
   string id = 1001;
}
message ActionBaseCollection {
   repeated ActionBase items = 1;
   bool isNull = 1000;
}
message AnimationOptions {
   double duration = 1;
   bool playing = 2;
   double repeatDelay = 3;
   string repeatType = 4;
   bool isNull = 1000;
   string id = 1001;
}
message AnimationOptionsCollection {
   repeated AnimationOptions items = 1;
   bool isNull = 1000;
}
message Attribute {
   string key = 1;
   string value = 2;
   string valueType = 3;
   bool isNull = 1000;
   string id = 1001;
}
message AttributeCollection {
   repeated Attribute items = 1;
   bool isNull = 1000;
}
message ChartMediaInfoValueSeries {
   string fieldName = 1;
   string tooltip = 2;
   double value = 3;
   bool isNull = 1000;
   string id = 1001;
}
message ChartMediaInfoValueSeriesCollection {
   repeated ChartMediaInfoValueSeries items = 1;
   bool isNull = 1000;
}
message CIM3DSymbolProperties {
   DominantSizeAxis dominantSizeAxis3D = 1;
   RotationOrder rotationOrder3D = 2;
   double scaleY = 3;
   double scaleZ = 4;
   bool isNull = 1000;
   string id = 1001;
}
message CIMAnimatedSymbolProperties {
   double duration = 1;
   string easing = 2;
   bool playAnimation = 3;
   double randomizeStartSeed = 4;
   bool randomizeStartTime = 5;
   double repeatDelay = 6;
   string repeatType = 7;
   bool reverseAnimation = 8;
   double startTimeOffset = 9;
   bool isNull = 1000;
   string id = 1001;
}
message CIMAnimatedSymbolPropertiesCollection {
   repeated CIMAnimatedSymbolProperties items = 1;
   bool isNull = 1000;
}
message CIMCalloutBase {
   CIMCalloutBaseType type = 1;
   double gap = 2;
   CIMSymbolBase leaderLineSymbol = 3;
   double leaderOffset = 4;
   double leaderTolerance = 5;
   string lineStyle = 6;
   bool isNull = 1000;
   string id = 1001;
}
message CIMClippingPath {
   string clippingType = 1;
   ExternalReferenceGeometryBase path = 2;
   bool isNull = 1000;
   string id = 1001;
}
message CIMClippingPathCollection {
   repeated CIMClippingPath items = 1;
   bool isNull = 1000;
}
message CIMColorRampBase {
   CIMColorRampBaseType type = 1;
   repeated double fromColor = 2;
   repeated double toColor = 3;
   repeated double colors = 4;
   repeated CIMColorRampBase colorRamps = 5;
   repeated double weights = 6;
   bool isNull = 1000;
   string id = 1001;
}
message CIMColorSubstitution {
   repeated double newColor = 1;
   repeated double oldColor = 2;
   bool isNull = 1000;
   string id = 1001;
}
message CIMColorSubstitutionCollection {
   repeated CIMColorSubstitution items = 1;
   bool isNull = 1000;
}
message CIMExpressionInfo {
   string title = 1;
   string expression = 2;
   string name = 3;
   string returnType = 4;
   bool isNull = 1000;
   string id = 1001;
}
message CIMExpressionInfoCollection {
   repeated CIMExpressionInfo items = 1;
   bool isNull = 1000;
}
message CIMGeometricEffectBase {
   CIMGeometricEffectBaseType type = 1;
   bool isControlMeasureLine = 2;
   string primitiveName = 3;
   string rule = 4;
   double angleTolerance = 5;
   string geometricEffectArrowType = 6;
   double width = 7;
   double size = 8;
   double beginCut = 9;
   double endCut = 10;
   bool invert = 11;
   double middleCut = 12;
   string controlPointEnding = 13;
   double customEndingOffset = 14;
   repeated double dashTemplate = 15;
   string lineDashEnding = 16;
   double offsetAlongLine = 17;
   string method = 18;
   string option = 19;
   double deflection = 20;
   double length = 21;
   string origin = 22;
   double angle = 23;
   double position = 24;
   string style = 25;
   double offsetX = 26;
   double offsetY = 27;
   double offset = 28;
   double spacing = 29;
   double edges = 30;
   double radius = 31;
   bool reverse = 32;
   double xScaleFactor = 33;
   double yScaleFactor = 34;
   bool suppress = 35;
   double fromWidth = 36;
   double toWidth = 37;
   double amplitude = 38;
   double period = 39;
   double seed = 40;
   string waveform = 41;
   bool isNull = 1000;
   string id = 1001;
}
message CIMMarkerGraphic {
   ExternalReferenceGeometryBase geometry = 1;
   CIMSymbolBase symbol = 2;
   string textString = 3;
   string primitiveName = 4;
   bool isNull = 1000;
   string id = 1001;
}
message CIMMarkerGraphicCollection {
   repeated CIMMarkerGraphic items = 1;
   bool isNull = 1000;
}
message CIMMarkerPlacementBase {
   CIMMarkerPlacementBaseType type = 1;
   string primitiveName = 2;
   bool angleToLine = 3;
   double offset = 4;
   string controlPointPlacement = 5;
   double customEndingOffset = 6;
   string endings = 7;
   double offsetAlongLine = 8;
   repeated double placementTemplate = 9;
   bool placePerPart = 10;
   string relativeTo = 11;
   double startPointOffset = 12;
   string extremityPlacement = 13;
   double interval = 14;
   bool placeAtExtremities = 15;
   double skipMarkerRate = 16;
   bool placeOnControlPoints = 17;
   bool placeOnEndPoints = 18;
   bool placeOnRegularVertices = 19;
   double beginPosition = 20;
   double endPosition = 21;
   bool flipFirst = 22;
   repeated double positionArray = 23;
   double maxRandomOffset = 24;
   double maxZoom = 25;
   double minZoom = 26;
   double numberOfSizes = 27;
   double seed = 28;
   string variationMethod = 29;
   string randomization = 30;
   bool clipAtBoundary = 31;
   string method = 32;
   double offsetX = 33;
   double offsetY = 34;
   string clipping = 35;
   double gridAngle = 36;
   string gridType = 37;
   double randomness = 38;
   bool shiftOddRows = 39;
   double stepX = 40;
   double stepY = 41;
   bool isNull = 1000;
   string id = 1001;
}
message CIMObjectMarker3DLOD {
   int32 faceCount = 1;
   string modelURI = 2;
   bool isNull = 1000;
   string id = 1001;
}
message CIMObjectMarker3DLODCollection {
   repeated CIMObjectMarker3DLOD items = 1;
   bool isNull = 1000;
}
message CIMPictureMarkerAnchorPoint {
   string x = 1;
   string y = 2;
   bool isNull = 1000;
   string id = 1001;
}
message CIMPrimitiveOverride {
   string expression = 1;
   string primitiveName = 2;
   string propertyName = 3;
   CIMExpressionInfo valueExpressionInfo = 4;
   bool isNull = 1000;
   string id = 1001;
}
message CIMPrimitiveOverrideCollection {
   repeated CIMPrimitiveOverride items = 1;
   bool isNull = 1000;
}
message CIMScaleDependentSizeVariation {
   double scale = 1;
   double size = 2;
   bool isNull = 1000;
   string id = 1001;
}
message CIMSymbolAnimationBase {
   CIMSymbolAnimationBaseType type = 1;
   CIMAnimatedSymbolProperties animatedSymbolProperties = 2;
   MapColor toColor = 3;
   double offsetX = 4;
   double offsetY = 5;
   bool rotateClockwise = 6;
   double toRotation = 7;
   double scaleFactor = 8;
   double toSize = 9;
   double toTransparency = 10;
   bool isNull = 1000;
   string id = 1001;
}
message CIMSymbolBase {
   repeated CIMGeometricEffectBase effects = 1;
   repeated CIMSymbolLayerBase symbolLayers = 2;
   string thumbnailURI = 3;
   bool useRealWorldSymbolSizes = 4;
   MapColor color = 5;
   double angle = 6;
   string angleAlignment = 7;
   repeated CIMSymbolAnimationBase animations = 8;
   CIMCalloutBase callout = 9;
   double haloSize = 10;
   CIMSymbolBase haloSymbol = 11;
   string primitiveName = 12;
   double scaleX = 13;
   CIM3DSymbolProperties symbol3DProperties = 14;
   double angleX = 15;
   double angleY = 16;
   string billboardMode3D = 17;
   string blockProgression = 18;
   bool compatibilityMode = 19;
   string countryISO = 20;
   double depth3D = 21;
   bool drawGlyphsAsGeometry = 22;
   bool drawSoftHyphen = 23;
   bool extrapolateBaselines = 24;
   double flipAngle = 25;
   string fontEffects = 26;
   string fontEncoding = 27;
   string fontFamilyName = 28;
   string fontStyleName = 29;
   string fontType = 30;
   double glyphRotation = 31;
   double height = 32;
   string hinting = 33;
   string horizontalAlignment = 34;
   double indentAfter = 35;
   double indentBefore = 36;
   double indentFirstLine = 37;
   bool kerning = 38;
   string languageISO = 39;
   double letterSpacing = 40;
   double letterWidth = 41;
   bool ligatures = 42;
   double lineGap = 43;
   string lineGapType = 44;
   double offsetX = 45;
   double offsetY = 46;
   double offsetZ = 47;
   bool overprint = 48;
   repeated double shadowColor = 49;
   double shadowOffsetX = 50;
   double shadowOffsetY = 51;
   bool smallCaps = 52;
   bool strikethrough = 53;
   CIMSymbolBase symbol = 54;
   string textCase = 55;
   string textDirection = 56;
   bool underline = 57;
   string verticalAlignment = 58;
   string verticalGlyphOrientation = 59;
   double wordSpacing = 60;
   CIMSymbolBaseType type = 61;
   bool isNull = 1000;
   string id = 1001;
}
message CIMSymbolBaseCollection {
   repeated CIMSymbolBase items = 1;
   bool isNull = 1000;
}
message CIMSymbolLayerBase {
   CIMSymbolLayerBaseType type = 1;
   bool colorLocked = 2;
   repeated CIMGeometricEffectBase effects = 3;
   bool enable = 4;
   string name = 5;
   bool overprint = 6;
   string primitiveName = 7;
   string capStyle = 8;
   bool closeCaps3D = 9;
   string joinStyle = 10;
   string lineStyle3D = 11;
   double miterLimit = 12;
   double width = 13;
   ExternalReferenceGeometryBase anchorPoint = 14;
   CIMVectorMarkerAnchorPoint anchorPointVector = 15;
   CIMPictureMarkerAnchorPoint anchorPointPicture = 16;
   string anchorPointUnits = 17;
   double angleX = 18;
   double angleY = 19;
   string billboardMode3D = 20;
   string dominantSizeAxis3D = 21;
   CIMMarkerPlacementBase markerPlacement = 22;
   double offsetX = 23;
   double offsetY = 24;
   double offsetZ = 25;
   bool rotateClockwise = 26;
   double rotation = 27;
   double size = 28;
   repeated CIMSymbolAnimationBase animations = 29;
   repeated double color = 30;
   bool excludeApiKey = 31;
   bool isBasemapReferenceLayer = 32;
   CIMColorRampBase colorRamp = 33;
   string gradientMethod = 34;
   double gradientSize = 35;
   string gradientSizeUnits = 36;
   string gradientType = 37;
   double interval = 38;
   repeated CIMColorSubstitution colorSubstitutions = 39;
   string textureFilter = 40;
   repeated double tintColor = 41;
   string url = 42;
   CIMSymbolBase lineSymbol = 43;
   double separation = 44;
   double angle = 45;
   double scaleX = 46;
   double height = 47;
   CIMClippingPath clippingPath = 48;
   double depth3D = 49;
   ExternalReferenceGeometryBase frame = 50;
   repeated CIMMarkerGraphic markerGraphics = 51;
   bool respectFrame = 52;
   bool scaleSymbolsProportionally = 53;
   bool verticalOrientation3D = 54;
   CIMAnimatedSymbolProperties animatedSymbolProperties = 55;
   bool invertBackfaceTexture = 56;
   int32 characterIndex = 57;
   string fontFamilyName = 58;
   string fontStyleName = 59;
   string fontType = 60;
   CIMSymbolBase symbol = 61;
   double depth = 62;
   bool isRestricted = 63;
   repeated CIMObjectMarker3DLOD lODs = 64;
   string modelURI = 65;
   string thumbnail = 66;
   bool useAnchorPoint = 67;
   string materialMode = 68;
   bool isNull = 1000;
   string id = 1001;
}
message CIMSymbolReference {
   double maxDistance = 1;
   double maxScale = 2;
   double minDistance = 3;
   double minScale = 4;
   repeated CIMPrimitiveOverride primitiveOverrides = 5;
   repeated CIMScaleDependentSizeVariation scaleDependentSizeVariation = 6;
   string stylePath = 7;
   CIMSymbolBase symbol = 8;
   string symbolName = 9;
   string type = 10;
   bool isNull = 1000;
   string id = 1001;
}
message CIMSymbolReferenceCollection {
   repeated CIMSymbolReference items = 1;
   bool isNull = 1000;
}
message CIMVectorMarkerAnchorPoint {
   string x = 1;
   string y = 2;
   bool isNull = 1000;
   string id = 1001;
}
message Content {
   string type = 1;
   string description = 2;
   string displayType = 3;
   string title = 4;
   ElementExpressionInfo expressionInfo = 5;
   repeated FieldInfo fieldInfos = 6;
   int32 activeMediaInfoIndex = 7;
   repeated MediaInfo mediaInfos = 8;
   int32 displayCount = 9;
   repeated RelatedRecordsInfoFieldOrder orderByFields = 10;
   int64 relationshipId = 11;
   string text = 12;
   repeated string outFields = 14;
   PopupTemplateContent creator = 15;
   bool isNull = 1000;
   string id = 1001;
}
message ContentCollection {
   repeated Content items = 1;
   bool isNull = 1000;
}
message ControlPoint {
   Geometry mapPoint = 1;
   SourcePoint sourcePoint = 2;
   bool isNull = 1000;
   string id = 1001;
}
message ControlPointCollection {
   repeated ControlPoint items = 1;
   bool isNull = 1000;
}
message ElementExpressionInfo {
   string expression = 1;
   string title = 2;
   bool isNull = 1000;
   string id = 1001;
}
message ElementExpressionInfoCollection {
   repeated ElementExpressionInfo items = 1;
   bool isNull = 1000;
}
message ExternalReferenceGeometryBase {
   ExternalReferenceGeometryType type = 1;
   ExternalReferenceSpatialReference spatialReference = 2;
   double m = 3;
   double x = 4;
   double y = 5;
   double z = 6;
   bool hasM = 7;
   bool hasZ = 8;
   repeated double curvePath = 9;
   repeated double paths = 10;
   repeated double curveRings = 11;
   repeated double rings = 12;
   double mmax = 13;
   double mmin = 14;
   double xmax = 15;
   double xmin = 16;
   double ymax = 17;
   double ymin = 18;
   double zmax = 19;
   double zmin = 20;
   bool isNull = 1000;
   string id = 1001;
}
message ExternalReferenceSpatialReference {
   int64 latestVcsWkid = 1;
   int64 latestWkid = 2;
   int64 vcsWkid = 3;
   int64 wkid = 4;
   bool isNull = 1000;
   string id = 1001;
}
message FieldInfo {
   string fieldName = 1;
   string label = 2;
   string tooltip = 3;
   string stringFieldOption = 4;
   FieldInfoFormat format = 5;
   bool isEditable = 6;
   bool visible = 7;
   bool isNull = 1000;
   string id = 1001;
}
message FieldInfoCollection {
   repeated FieldInfo items = 1;
   bool isNull = 1000;
}
message FieldInfoFormat {
   int32 places = 1;
   bool digitSeparator = 2;
   string dateFormat = 3;
   bool isNull = 1000;
   string id = 1001;
}
message FieldInfoFormatCollection {
   repeated FieldInfoFormat items = 1;
   bool isNull = 1000;
}
message Geometry {
   string type = 1;
   Geometry extent = 2;
   SpatialReference spatialReference = 3;
   double longitude = 4;
   double latitude = 5;
   double x = 6;
   double y = 7;
   double z = 8;
   repeated MapPath paths = 9;
   repeated MapPath rings = 10;
   double xmax = 11;
   double xmin = 12;
   double ymax = 13;
   double ymin = 14;
   double zmax = 15;
   double zmin = 16;
   double mmax = 17;
   double mmin = 18;
   bool hasM = 19;
   bool hasZ = 20;
   double m = 21;
   Geometry centroid = 22;
   bool isSelfIntersecting = 23;
   Geometry center = 24;
   bool geodesic = 25;
   int32 numberOfPoints = 26;
   double radius = 27;
   string radiusUnit = 28;
   repeated MapPoint points = 30;
   bool isSimple = 31;
   repeated MeshComponent components = 32;
   MeshTransform transform = 33;
   MeshVertexAttributes vertexAttributes = 34;
   MeshVertexSpace vertexSpace = 35;
   bool isNull = 1000;
   string id = 1001;
}
message GeometryCollection {
   repeated Geometry items = 1;
   bool isNull = 1000;
}
message Graphic {
   Geometry geometry = 2;
   Symbol symbol = 3;
   PopupTemplate popupTemplate = 4;
   repeated Attribute attributes = 5;
   bool visible = 6;
   string aggregateGeometries = 7;
   GraphicOrigin origin = 8;
   string layerId = 9;
   string viewId = 10;
   repeated Attribute stackedAttributes = 11;
   bool isNull = 1000;
   string id = 1001;
}
message GraphicCollection {
   repeated Graphic items = 1;
   bool isNull = 1000;
}
message GraphicOrigin {
   string layerId = 1;
   string arcGISLayerId = 2;
   int32 layerIndex = 3;
   bool isNull = 1000;
   string id = 1001;
}
message GraphicOriginCollection {
   repeated GraphicOrigin items = 1;
   bool isNull = 1000;
}
message GroundIntersectionResult {
   Geometry mapPoint = 1;
   double distance = 2;
   bool isNull = 1000;
   string id = 1001;
}
message HitTestResult {
   ScreenPoint screenPoint = 1;
   repeated ViewHit results = 2;
   GroundIntersectionResult ground = 3;
   bool isNull = 1000;
   string id = 1001;
}
message HitTestResultCollection {
   repeated HitTestResult items = 1;
   bool isNull = 1000;
}
message ImageData {
   bytes data = 1;
   string colorSpace = 2;
   int64 height = 3;
   int64 width = 4;
   bool isNull = 1000;
   string id = 1001;
}
message ImageDataCollection {
   repeated ImageData items = 1;
   bool isNull = 1000;
}
message ImageElementImage {
   ImageData imageData = 1;
   string imageString = 2;
   string layerId = 3;
   bool isNull = 1000;
   string id = 1001;
}
message ImageElementImageCollection {
   repeated ImageElementImage items = 1;
   bool isNull = 1000;
}
message MapColor {
   repeated double rgbaValues = 1;
   string hexOrNameValue = 2;
   bool isNull = 1000;
   string id = 1001;
}
message MapColorCollection {
   repeated MapColor items = 1;
   bool isNull = 1000;
}
message MapFont {
   double size = 1;
   string family = 2;
   string fontStyle = 3;
   string weight = 4;
   string decoration = 5;
   bool isNull = 1000;
   string id = 1001;
}
message MapFontCollection {
   repeated MapFont items = 1;
   bool isNull = 1000;
}
message MapPath {
   repeated MapPoint points = 1;
   bool isNull = 1000;
   string id = 1001;
}
message MapPathCollection {
   repeated MapPath items = 1;
   bool isNull = 1000;
}
message MapPoint {
   repeated double coordinates = 1;
   bool isNull = 1000;
   string id = 1001;
}
message MapPointCollection {
   repeated MapPoint items = 1;
   bool isNull = 1000;
}
message MediaElement {
   string type = 1;
   double opacity = 2;
   AnimationOptions animationOptions = 3;
   MediaElementBaseGeoreference georeference = 4;
   ImageElementImage image = 5;
   string layerId = 6;
   VideoElementVideo video = 7;
   bool isNull = 1000;
   string id = 1001;
}
message MediaElementBaseGeoreference {
   string type = 1;
   Geometry extent = 2;
   double rotation = 3;
   Geometry bottomLeft = 4;
   Geometry bottomRight = 5;
   Geometry topLeft = 6;
   Geometry topRight = 7;
   repeated ControlPoint controlPoints = 8;
   int32 width = 9;
   int32 height = 10;
   bool isNull = 1000;
   string id = 1001;
}
message MediaInfo {
   string type = 1;
   string altText = 2;
   string caption = 3;
   string title = 4;
   MediaInfoValue value = 5;
   double refreshInterval = 6;
   bool isNull = 1000;
   string id = 1001;
}
message MediaInfoCollection {
   repeated MediaInfo items = 1;
   bool isNull = 1000;
}
message MediaInfoValue {
   repeated string fields = 1;
   string normalizeField = 2;
   string tooltipField = 3;
   repeated ChartMediaInfoValueSeries series = 4;
   string linkURL = 5;
   string sourceURL = 6;
   bool isNull = 1000;
   string id = 1001;
}
message MediaInfoValueCollection {
   repeated MediaInfoValue items = 1;
   bool isNull = 1000;
}
message MeshComponent {
   bytes faces = 1;
   MeshComponentMaterial material = 2;
   string name = 3;
   string shading = 4;
   bool isNull = 1000;
   string id = 1001;
}
message MeshComponentCollection {
   repeated MeshComponent items = 1;
   bool isNull = 1000;
}
message MeshComponentMaterial {
   double alphaCutoff = 1;
   string alphaMode = 2;
   MapColor color = 3;
   MeshTexture colorTexture = 4;
   MeshTextureTransform colorTextureTransform = 5;
   bool doubleSided = 6;
   MeshTexture normalTexture = 7;
   MeshTextureTransform normalTextureTransform = 8;
   MapColor emissiveColor = 9;
   MeshTexture emissiveTexture = 10;
   MeshTextureTransform emissiveTextureTransform = 11;
   double metallic = 12;
   MeshTexture metallicRoughnessTexture = 13;
   MeshTexture occlusionTexture = 14;
   MeshTextureTransform occlusionTextureTransform = 15;
   double roughness = 16;
   bool isNull = 1000;
   string id = 1001;
}
message MeshComponentMaterialCollection {
   repeated MeshComponentMaterial items = 1;
   bool isNull = 1000;
}
message MeshTexture {
   ImageData imageData = 1;
   repeated string wrap = 2;
   bool transparent = 3;
   string url = 4;
   bool isNull = 1000;
   string id = 1001;
}
message MeshTextureCollection {
   repeated MeshTexture items = 1;
   bool isNull = 1000;
}
message MeshTextureTransform {
   repeated double offset = 1;
   double rotation = 2;
   repeated double scale = 3;
   bool isNull = 1000;
   string id = 1001;
}
message MeshTextureTransformCollection {
   repeated MeshTextureTransform items = 1;
   bool isNull = 1000;
}
message MeshTransform {
   double rotationAngle = 1;
   repeated double rotationAxis = 2;
   repeated double scale = 3;
   repeated double translation = 4;
   bool isNull = 1000;
   string id = 1001;
}
message MeshTransformCollection {
   repeated MeshTransform items = 1;
   bool isNull = 1000;
}
message MeshVertexAttributes {
   bytes color = 1;
   repeated double normal = 2;
   repeated double position = 3;
   repeated double tangent = 4;
   repeated double uv = 5;
   bool isNull = 1000;
   string id = 1001;
}
message MeshVertexAttributesCollection {
   repeated MeshVertexAttributes items = 1;
   bool isNull = 1000;
}
message MeshVertexSpace {
   string type = 1;
   repeated double origin = 2;
   bool isNull = 1000;
   string id = 1001;
}
message MeshVertexSpaceCollection {
   repeated MeshVertexSpace items = 1;
   bool isNull = 1000;
}
message NetworkFeature {
   string type = 1;
   Geometry geometry = 2;
   PopupTemplate popupTemplate = 3;
   string name = 4;
   int64 endTime = 5;
   double endTimeOffset = 6;
   int64 startTime = 7;
   double startTimeOffset = 8;
   double totalDistance = 9;
   double totalDuration = 10;
   int64 arrivalTime = 11;
   double arrivalTimeOffset = 12;
   string directionPointType = 13;
   string displayText = 14;
   double sequence = 15;
   string directionLineType = 16;
   double distance = 17;
   double duration = 18;
   string pointBarrierType = 19;
   string fullEdge = 20;
   string polygonBarrierType = 21;
   int64 arriveTime = 22;
   double arriveTimeOffset = 23;
   string curbApproach = 24;
   int64 departTime = 25;
   double departTimeOffset = 26;
   string locationType = 27;
   string status = 28;
   int64 timeWindowEnd = 29;
   int64 timeWindowStart = 30;
   bool isNull = 1000;
   string id = 1001;
}
message PopupExpressionInfo {
   string expression = 1;
   string name = 2;
   string title = 3;
   string returnType = 4;
   bool isNull = 1000;
   string id = 1001;
}
message PopupExpressionInfoCollection {
   repeated PopupExpressionInfo items = 1;
   bool isNull = 1000;
}
message PopupTemplate {
   string title = 1;
   repeated string outFields = 2;
   repeated FieldInfo fieldInfos = 3;
   PopupTemplateContent content = 4;
   repeated PopupExpressionInfo expressionInfos = 5;
   bool overwriteActions = 6;
   bool returnGeometry = 7;
   repeated ActionBase actions = 8;
   bool hasTitleFunction = 10;
   bool hasContentFunction = 11;
   bool isNull = 1000;
   string id = 1001;
}
message PopupTemplateCollection {
   repeated PopupTemplate items = 1;
   bool isNull = 1000;
}
message PopupTemplateContent {
   repeated Content contentCollection = 1;
   string elementReferenceId = 2;
   string contentString = 3;
   bool hasContentFunction = 4;
   string widgetId = 5;
   bool isNull = 1000;
   string id = 1001;
}
message PopupTemplateContentCollection {
   repeated PopupTemplateContent items = 1;
   bool isNull = 1000;
}
message RelatedRecordsInfoFieldOrder {
   bool isNull = 1000;
   string id = 1001;
}
message RelatedRecordsInfoFieldOrderCollection {
   repeated RelatedRecordsInfoFieldOrder items = 1;
   bool isNull = 1000;
}
message ScreenPoint {
   double x = 1;
   double y = 2;
   bool isNull = 1000;
   string id = 1001;
}
message ScreenPointCollection {
   repeated ScreenPoint items = 1;
   bool isNull = 1000;
}
message SourcePoint {
   double x = 1;
   double y = 2;
   bool isNull = 1000;
   string id = 1001;
}
message SourcePointCollection {
   repeated SourcePoint items = 1;
   bool isNull = 1000;
}
message SpatialReference {
   int32 wkid = 1;
   string wkt = 2;
   string wkt2 = 3;
   bool isNull = 1000;
   string id = 1001;
}
message SpatialReferenceCollection {
   repeated SpatialReference items = 1;
   bool isNull = 1000;
}
message Symbol {
   string type = 1;
   MapColor color = 2;
   Symbol outline = 3;
   double size = 4;
   string style = 5;
   double angle = 6;
   double xoffset = 7;
   double yoffset = 8;
   double width = 9;
   string lineStyle = 10;
   string text = 11;
   MapColor haloColor = 12;
   double haloSize = 13;
   MapFont font = 14;
   double height = 15;
   string url = 16;
   MapColor backgroundColor = 17;
   double borderLineSize = 18;
   MapColor borderLineColor = 19;
   string horizontalAlignment = 20;
   bool kerning = 21;
   double lineHeight = 22;
   double lineWidth = 23;
   bool rotated = 24;
   string verticalAlignment = 25;
   double xscale = 26;
   double yscale = 27;
   string name = 29;
   string portalUrl = 30;
   string styleName = 31;
   string styleUrl = 32;
   CIMSymbolReference data = 33;
   bool isNull = 1000;
   string id = 1001;
}
message SymbolCollection {
   repeated Symbol items = 1;
   bool isNull = 1000;
}
message VideoElementVideo {
   string videoString = 1;
   string layerId = 2;
   bool isNull = 1000;
   string id = 1001;
}
message VideoElementVideoCollection {
   repeated VideoElementVideo items = 1;
   bool isNull = 1000;
}
message ViewHit {
   string type = 1;
   Geometry mapPoint = 2;
   Graphic graphic = 3;
   string layerId = 4;
   double distance = 5;
   MediaElement mediaElement = 6;
   SourcePoint sourcePoint = 7;
   NetworkFeature networkFeature = 8;
   bool isNull = 1000;
   string id = 1001;
}
message ViewHitCollection {
   repeated ViewHit items = 1;
   bool isNull = 1000;
}

`;