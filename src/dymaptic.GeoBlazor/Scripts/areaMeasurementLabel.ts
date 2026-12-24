import { buildDotNetAreaMeasurementLabelGenerated } from './areaMeasurementLabel.gb';
import { buildJsAreaMeasurementLabelGenerated } from './areaMeasurementLabel.gb';

export function buildDotNetAreaMeasurementLabel(jsObject: any): any {
    return buildDotNetAreaMeasurementLabelGenerated(jsObject);
}

export function buildJsAreaMeasurementLabel(dotNetObject: any): any {
    return buildJsAreaMeasurementLabelGenerated(dotNetObject);
}
