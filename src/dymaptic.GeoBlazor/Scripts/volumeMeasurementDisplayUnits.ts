import { buildDotNetVolumeMeasurementDisplayUnitsGenerated } from './volumeMeasurementDisplayUnits.gb';
import { buildJsVolumeMeasurementDisplayUnitsGenerated } from './volumeMeasurementDisplayUnits.gb';

export function buildDotNetVolumeMeasurementDisplayUnits(jsObject: any): any {
    return buildDotNetVolumeMeasurementDisplayUnitsGenerated(jsObject);
}

export function buildJsVolumeMeasurementDisplayUnits(dotNetObject: any): any {
    return buildJsVolumeMeasurementDisplayUnitsGenerated(dotNetObject);
}
