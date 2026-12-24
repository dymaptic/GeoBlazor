import { buildJsPixelBlockBandDataGenerated } from './pixelBlockBandData.gb';
import { buildDotNetPixelBlockBandDataGenerated } from './pixelBlockBandData.gb';

export function buildDotNetPixelBlockBandData(jsObject: any): any {
    return buildDotNetPixelBlockBandDataGenerated(jsObject);
}

export function buildJsPixelBlockBandData(dotNetObject: any): any {
    return buildJsPixelBlockBandDataGenerated(dotNetObject);
}
