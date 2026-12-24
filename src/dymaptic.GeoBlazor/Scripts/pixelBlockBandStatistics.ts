import { buildDotNetPixelBlockBandStatisticsGenerated } from './pixelBlockBandStatistics.gb';
import { buildJsPixelBlockBandStatisticsGenerated } from './pixelBlockBandStatistics.gb';

export function buildDotNetPixelBlockBandStatistics(jsObject: any): any {
    return buildDotNetPixelBlockBandStatisticsGenerated(jsObject);
}

export function buildJsPixelBlockBandStatistics(dotNetObject: any): any {
    return buildJsPixelBlockBandStatisticsGenerated(dotNetObject);
}
