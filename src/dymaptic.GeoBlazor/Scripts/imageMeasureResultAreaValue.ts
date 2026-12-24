import { buildDotNetImageMeasureResultAreaValueGenerated } from './imageMeasureResultAreaValue.gb';
import { buildJsImageMeasureResultAreaValueGenerated } from './imageMeasureResultAreaValue.gb';

export function buildDotNetImageMeasureResultAreaValue(jsObject: any): any {
    return buildDotNetImageMeasureResultAreaValueGenerated(jsObject);
}

export function buildJsImageMeasureResultAreaValue(dotNetObject: any): any {
    return buildJsImageMeasureResultAreaValueGenerated(dotNetObject);
}
