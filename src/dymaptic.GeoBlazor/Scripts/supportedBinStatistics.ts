import { buildDotNetSupportedBinStatisticsGenerated } from './supportedBinStatistics.gb';
import { buildJsSupportedBinStatisticsGenerated } from './supportedBinStatistics.gb';

export function buildDotNetSupportedBinStatistics(jsObject: any): any {
    return buildDotNetSupportedBinStatisticsGenerated(jsObject);
}

export function buildJsSupportedBinStatistics(dotNetObject: any): any {
    return buildJsSupportedBinStatisticsGenerated(dotNetObject);
}
