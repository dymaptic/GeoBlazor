import { buildDotNetPointSizeSplatAlgorithmGenerated } from './pointSizeSplatAlgorithm.gb';
import { buildJsPointSizeSplatAlgorithmGenerated } from './pointSizeSplatAlgorithm.gb';

export function buildJsPointSizeSplatAlgorithm(dotNetObject: any): any {
    return buildJsPointSizeSplatAlgorithmGenerated(dotNetObject);
}     

export function buildDotNetPointSizeSplatAlgorithm(jsObject: any): any {
    return buildDotNetPointSizeSplatAlgorithmGenerated(jsObject);
}
