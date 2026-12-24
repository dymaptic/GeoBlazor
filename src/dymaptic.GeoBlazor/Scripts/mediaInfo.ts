
import {buildDotNetBarChartMediaInfo, buildJsBarChartMediaInfo} from './barChartMediaInfo';
import {buildDotNetColumnChartMediaInfo, buildJsColumnChartMediaInfo} from './columnChartMediaInfo';
import {buildDotNetImageMediaInfo, buildJsImageMediaInfo} from './imageMediaInfo';
import {buildDotNetLineChartMediaInfo, buildJsLineChartMediaInfo} from './lineChartMediaInfo';
import {buildDotNetPieChartMediaInfo, buildJsPieChartMediaInfo} from './pieChartMediaInfo';

export function buildDotNetMediaInfo(jsObject: any): any {
    switch (jsObject?.type) {
        case 'bar-chart':
            return buildDotNetBarChartMediaInfo(jsObject);
        case 'column-chart':
            return buildDotNetColumnChartMediaInfo(jsObject);
        case 'image-media':
            return buildDotNetImageMediaInfo(jsObject);
        case 'line-chart':
            return buildDotNetLineChartMediaInfo(jsObject);
        case 'pie-chart':
            return buildDotNetPieChartMediaInfo(jsObject);
        default:
            throw new Error('Unknown media info type');
    }
}

export function buildJsMediaInfo(dotNetObject: any): any {
    switch (dotNetObject?.type) {
        case 'bar-chart':
            return buildJsBarChartMediaInfo(dotNetObject);
        case 'column-chart':
            return buildJsColumnChartMediaInfo(dotNetObject);
        case 'image':
            return buildJsImageMediaInfo(dotNetObject);
        case 'line-chart':
            return buildJsLineChartMediaInfo(dotNetObject);
        case 'pie-chart':
            return buildJsPieChartMediaInfo(dotNetObject);
        default:
            throw new Error('Unknown media info type');
    }
}
