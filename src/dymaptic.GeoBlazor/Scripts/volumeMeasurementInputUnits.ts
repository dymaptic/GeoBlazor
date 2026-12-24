import { buildDotNetVolumeMeasurementInputUnitsGenerated } from './volumeMeasurementInputUnits.gb';
import { buildJsVolumeMeasurementInputUnitsGenerated } from './volumeMeasurementInputUnits.gb';

export function buildDotNetVolumeMeasurementInputUnits(jsObject: any): any {
    return buildDotNetVolumeMeasurementInputUnitsGenerated(jsObject);
}

export function buildJsVolumeMeasurementInputUnits(dotNetObject: any): any {
    return buildJsVolumeMeasurementInputUnitsGenerated(dotNetObject);
}
