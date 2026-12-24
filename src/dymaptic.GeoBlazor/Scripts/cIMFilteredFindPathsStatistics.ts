import { buildJsCIMFilteredFindPathsStatisticsGenerated } from './cIMFilteredFindPathsStatistics.gb';
import { buildDotNetCIMFilteredFindPathsStatisticsGenerated } from './cIMFilteredFindPathsStatistics.gb';

export function buildDotNetCIMFilteredFindPathsStatistics(jsObject: any): any {
    return buildDotNetCIMFilteredFindPathsStatisticsGenerated(jsObject);
}

export function buildJsCIMFilteredFindPathsStatistics(dotNetObject: any): any {
    return buildJsCIMFilteredFindPathsStatisticsGenerated(dotNetObject);
}
