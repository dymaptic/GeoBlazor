import { buildDotNetRasterSensorInfoGenerated } from './rasterSensorInfo.gb';
import { buildJsRasterSensorInfoGenerated } from './rasterSensorInfo.gb';

export function buildJsRasterSensorInfo(dotNetObject: any): any {
    return buildJsRasterSensorInfoGenerated(dotNetObject);
}     

export function buildDotNetRasterSensorInfo(jsObject: any): any {
    return buildDotNetRasterSensorInfoGenerated(jsObject);
}
