import { buildJsBaseImageMeasureParametersGenerated } from './baseImageMeasureParameters.gb';
import { buildDotNetBaseImageMeasureParametersGenerated } from './baseImageMeasureParameters.gb';
export function buildJsBaseImageMeasureParameters(dotNetObject: any): any {
    return buildJsBaseImageMeasureParametersGenerated(dotNetObject);
}     

export function buildDotNetBaseImageMeasureParameters(jsObject: any): any {
    return buildDotNetBaseImageMeasureParametersGenerated(jsObject);
}
