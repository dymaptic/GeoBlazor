import { buildJsRasterDataSourceGenerated } from './rasterDataSource.gb';
import { buildDotNetRasterDataSourceGenerated } from './rasterDataSource.gb';

export function buildJsRasterDataSource(dotNetObject: any): any {
    const jsSource = buildJsRasterDataSourceGenerated(dotNetObject);
    jsSource.type = 'raster';
    return jsSource;
}     

export function buildDotNetRasterDataSource(jsObject: any): any {
    return buildDotNetRasterDataSourceGenerated(jsObject);
}
