import { buildDotNetPointSizeFixedSizeAlgorithmGenerated } from './pointSizeFixedSizeAlgorithm.gb';
import { buildJsPointSizeFixedSizeAlgorithmGenerated } from './pointSizeFixedSizeAlgorithm.gb';

export function buildJsPointSizeFixedSizeAlgorithm(dotNetObject: any): any {
    return buildJsPointSizeFixedSizeAlgorithmGenerated(dotNetObject);
}     

export function buildDotNetPointSizeFixedSizeAlgorithm(jsObject: any): any {
    return buildDotNetPointSizeFixedSizeAlgorithmGenerated(jsObject);
}
