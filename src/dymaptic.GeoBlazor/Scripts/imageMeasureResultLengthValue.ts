import { buildDotNetImageMeasureResultLengthValueGenerated } from './imageMeasureResultLengthValue.gb';
import { buildJsImageMeasureResultLengthValueGenerated } from './imageMeasureResultLengthValue.gb';

export function buildDotNetImageMeasureResultLengthValue(jsObject: any): any {
    return buildDotNetImageMeasureResultLengthValueGenerated(jsObject);
}

export function buildJsImageMeasureResultLengthValue(dotNetObject: any): any {
    return buildJsImageMeasureResultLengthValueGenerated(dotNetObject);
}
