import { buildDotNetIChartMediaInfoGenerated } from './iChartMediaInfo.gb';
import { buildJsIChartMediaInfoGenerated } from './iChartMediaInfo.gb';

export function buildDotNetIChartMediaInfo(jsObject: any): any {
    return buildDotNetIChartMediaInfoGenerated(jsObject);

}

export function buildJsIChartMediaInfo(dotNetObject: any): any {
    return buildJsIChartMediaInfoGenerated(dotNetObject);

}
