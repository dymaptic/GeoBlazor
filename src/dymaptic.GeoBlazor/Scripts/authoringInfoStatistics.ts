import { buildDotNetAuthoringInfoStatisticsGenerated } from './authoringInfoStatistics.gb';
import { buildJsAuthoringInfoStatisticsGenerated } from './authoringInfoStatistics.gb';

export function buildJsAuthoringInfoStatistics(dotNetObject: any): any {
    return buildJsAuthoringInfoStatisticsGenerated(dotNetObject);
}     

export function buildDotNetAuthoringInfoStatistics(jsObject: any): any {
    return buildDotNetAuthoringInfoStatisticsGenerated(jsObject);
}
