import { buildJsImageSampleResultGenerated } from './imageSampleResult.gb';
import { buildDotNetImageSampleResultGenerated } from './imageSampleResult.gb';

export function buildDotNetImageSampleResult(jsObject: any): any {
    return buildDotNetImageSampleResultGenerated(jsObject);
}

export function buildJsImageSampleResult(dotNetObject: any): any {
    return buildJsImageSampleResultGenerated(dotNetObject);
}
