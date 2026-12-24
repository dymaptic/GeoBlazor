import { buildDotNetLinearMeasurementGenerated } from './linearMeasurement.gb';
import { buildJsLinearMeasurementGenerated } from './linearMeasurement.gb';

export function buildDotNetLinearMeasurement(jsObject: any): any {
    return buildDotNetLinearMeasurementGenerated(jsObject);
}

export function buildJsLinearMeasurement(dotNetObject: any): any {
    return buildJsLinearMeasurementGenerated(dotNetObject);
}
