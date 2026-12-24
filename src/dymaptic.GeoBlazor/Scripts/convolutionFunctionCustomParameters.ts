import { buildJsConvolutionFunctionCustomParametersGenerated } from './convolutionFunctionCustomParameters.gb';
import { buildDotNetConvolutionFunctionCustomParametersGenerated } from './convolutionFunctionCustomParameters.gb';
export function buildDotNetConvolutionFunctionCustomParameters(jsObject: any): any {
    return buildDotNetConvolutionFunctionCustomParametersGenerated(jsObject);
}

export function buildJsConvolutionFunctionCustomParameters(dotNetObject: any): any {
    return buildJsConvolutionFunctionCustomParametersGenerated(dotNetObject);
}
