namespace dymaptic.GeoBlazor.Test.Blazor.Shared.Fixtures;

/// <summary>
///     Provides deterministic ArcGIS MapServer responses for nested TileLayer browser tests.
/// </summary>
public static class NestedSublayerMapServerFixture
{
    public const string ServicePath = "/fixtures/nested-sublayer/MapServer";

    public const string ServiceMetadata = """
        {
          "currentVersion": 11.3,
          "serviceDescription": "Deterministic nested-sublayer test fixture",
          "mapName": "Layers",
          "description": "Deterministic nested-sublayer test fixture",
          "copyrightText": "",
          "supportsDynamicLayers": false,
          "layers": [
            {
              "id": 0,
              "name": "Fixture parent",
              "parentLayerId": -1,
              "defaultVisibility": true,
              "subLayerIds": [1],
              "minScale": 0,
              "maxScale": 0
            },
            {
              "id": 1,
              "name": "Fixture child",
              "parentLayerId": 0,
              "defaultVisibility": true,
              "subLayerIds": null,
              "minScale": 0,
              "maxScale": 0
            }
          ],
          "tables": [],
          "spatialReference": { "wkid": 102100, "latestWkid": 3857 },
          "singleFusedMapCache": true,
          "tileInfo": {
            "rows": 256,
            "cols": 256,
            "dpi": 96,
            "format": "PNG32",
            "compressionQuality": 0,
            "origin": { "x": -20037508.342787, "y": 20037508.342787 },
            "spatialReference": { "wkid": 102100, "latestWkid": 3857 },
            "lods": [
              { "level": 0, "resolution": 156543.033928, "scale": 591657527.591555 }
            ]
          },
          "initialExtent": {
            "xmin": -20037508.342787,
            "ymin": -20037508.342787,
            "xmax": 20037508.342787,
            "ymax": 20037508.342787,
            "spatialReference": { "wkid": 102100, "latestWkid": 3857 }
          },
          "fullExtent": {
            "xmin": -20037508.342787,
            "ymin": -20037508.342787,
            "xmax": 20037508.342787,
            "ymax": 20037508.342787,
            "spatialReference": { "wkid": 102100, "latestWkid": 3857 }
          },
          "units": "esriMeters",
          "supportedImageFormatTypes": "PNG32",
          "capabilities": "Map,TilesOnly"
        }
        """;

    public const string ParentLayerMetadata = """
        {
          "currentVersion": 11.3,
          "id": 0,
          "name": "Fixture parent",
          "type": "Group Layer",
          "description": "",
          "geometryType": null,
          "copyrightText": "",
          "parentLayer": null,
          "subLayers": [{ "id": 1, "name": "Fixture child" }],
          "minScale": 0,
          "maxScale": 0,
          "defaultVisibility": true
        }
        """;

    public const string ChildLayerMetadata = """
        {
          "currentVersion": 11.3,
          "id": 1,
          "name": "Fixture child",
          "type": "Feature Layer",
          "description": "",
          "geometryType": "esriGeometryPoint",
          "copyrightText": "",
          "parentLayer": { "id": 0, "name": "Fixture parent" },
          "subLayers": [],
          "minScale": 0,
          "maxScale": 0,
          "defaultVisibility": true,
          "displayField": "name",
          "fields": [
            { "name": "OBJECTID", "type": "esriFieldTypeOID", "alias": "OBJECTID" },
            { "name": "name", "type": "esriFieldTypeString", "alias": "Name", "length": 64 }
          ],
          "objectIdField": "OBJECTID",
          "capabilities": "Map,Query"
        }
        """;

    public static byte[] TransparentTile { get; } = Convert.FromBase64String(
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=");

    /// <summary>
    ///     Registers every response needed by the fixture without coupling the shared test project to a server host.
    /// </summary>
    public static void MapEndpoints(Action<string, string> mapJson, Action<string, byte[]> mapTile)
    {
        mapJson(ServicePath, ServiceMetadata);
        mapJson($"{ServicePath}/0", ParentLayerMetadata);
        mapJson($"{ServicePath}/1", ChildLayerMetadata);
        mapTile($"{ServicePath}/tile/{{**tilePath}}", TransparentTile);
    }
}
