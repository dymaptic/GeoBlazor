import { buildDotNetMeasureAreaFromImageResultGenerated } from './measureAreaFromImageResult.gb';
import { buildJsMeasureAreaFromImageResultGenerated } from './measureAreaFromImageResult.gb';

export function buildDotNetMeasureAreaFromImageResult(jsObject: any): any {
    return buildDotNetMeasureAreaFromImageResultGenerated(jsObject);
}

export function buildJsMeasureAreaFromImageResult(dotNetObject: any): any {
    return buildJsMeasureAreaFromImageResultGenerated(dotNetObject);
}
