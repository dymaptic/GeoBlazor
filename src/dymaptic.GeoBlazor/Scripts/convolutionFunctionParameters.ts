import { buildJsConvolutionFunctionParametersGenerated } from './convolutionFunctionParameters.gb';
import { buildDotNetConvolutionFunctionParametersGenerated } from './convolutionFunctionParameters.gb';
export function buildDotNetConvolutionFunctionParameters(jsObject: any): any {
    return buildDotNetConvolutionFunctionParametersGenerated(jsObject);
}

export function buildJsConvolutionFunctionParameters(dotNetObject: any): any {
    return buildJsConvolutionFunctionParametersGenerated(dotNetObject);
}
