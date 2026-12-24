import { buildDotNetImageMeasureResultAngleValueGenerated } from './imageMeasureResultAngleValue.gb';
import { buildJsImageMeasureResultAngleValueGenerated } from './imageMeasureResultAngleValue.gb';

export function buildDotNetImageMeasureResultAngleValue(jsObject: any): any {
    return buildDotNetImageMeasureResultAngleValueGenerated(jsObject);
}

export function buildJsImageMeasureResultAngleValue(dotNetObject: any): any {
    return buildJsImageMeasureResultAngleValueGenerated(dotNetObject);
}
