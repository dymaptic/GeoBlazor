import { buildDotNetVectorTileLayerCurrentStyleInfoGenerated } from './vectorTileLayerCurrentStyleInfo.gb';
import { buildJsVectorTileLayerCurrentStyleInfoGenerated } from './vectorTileLayerCurrentStyleInfo.gb';

export function buildJsVectorTileLayerCurrentStyleInfo(dotNetObject: any): any {
    return buildJsVectorTileLayerCurrentStyleInfoGenerated(dotNetObject);
}     

export function buildDotNetVectorTileLayerCurrentStyleInfo(jsObject: any): any {
    return buildDotNetVectorTileLayerCurrentStyleInfoGenerated(jsObject);
}
