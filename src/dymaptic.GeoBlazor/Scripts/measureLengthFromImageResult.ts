import { buildDotNetMeasureLengthFromImageResultGenerated } from './measureLengthFromImageResult.gb';
import { buildJsMeasureLengthFromImageResultGenerated } from './measureLengthFromImageResult.gb';

export function buildDotNetMeasureLengthFromImageResult(jsObject: any): any {
    return buildDotNetMeasureLengthFromImageResultGenerated(jsObject);
}

export function buildJsMeasureLengthFromImageResult(dotNetObject: any): any {
    return buildJsMeasureLengthFromImageResultGenerated(dotNetObject);
}
