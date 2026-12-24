## Parquet layer from several files

<!-- key: dymaptic.GeoBlazor.Components.ParquetFilesData#class:ParquetFilesData#1 hash: 79b1f37c3f0c9659 -->

```csharp
// ArcGIS: new ParquetLayer({ data: new ParquetFilesData({ urls: […] }) }).
var layer = new ParquetLayer(
    data: new ParquetFilesData(
        urls:
        [
            "https://example.com/path/to/parquetfile1.parquet",
            "https://example.com/path/to/parquetfile2.parquet"
        ]));
```

## Parquet file urls

<!-- key: dymaptic.GeoBlazor.Components.ParquetFilesData#property:Urls#1 hash: c6c82d064c6d5ee1 -->

```csharp
// The legacy form passes urls straight to the layer; the data record carries the same list.
var layer = new ParquetLayer(
    data: new ParquetFilesData(
        urls:
        [
            "https://example.com/path/to/parquetfile1.parquet",
            "https://example.com/path/to/parquetfile2.parquet"
        ]));

IReadOnlyList<string>? urls = parquetFilesData.Urls;
```
