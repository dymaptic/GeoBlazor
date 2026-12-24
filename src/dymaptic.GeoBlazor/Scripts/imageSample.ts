import { buildJsImageSampleGenerated } from './imageSample.gb';
import { buildDotNetImageSampleGenerated } from './imageSample.gb';

export function buildDotNetImageSample(jsObject: any): any {
    return buildDotNetImageSampleGenerated(jsObject);
}

export function buildJsImageSample(dotNetObject: any): any {
    return buildJsImageSampleGenerated(dotNetObject);
}
