import { buildDotNetRestTransformationGenerated } from './restTransformation.gb';
import { buildJsRestTransformationGenerated } from './restTransformation.gb';

export function buildDotNetRestTransformation(jsObject: any): any {
    return buildDotNetRestTransformationGenerated(jsObject);
}

export function buildJsRestTransformation(dotNetObject: any): any {
    return buildJsRestTransformationGenerated(dotNetObject);
}
