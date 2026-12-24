import { buildDotNetMeasureFromImageParametersGenerated } from './measureFromImageParameters.gb';
import { buildJsMeasureFromImageParametersGenerated } from './measureFromImageParameters.gb';

export function buildDotNetMeasureFromImageParameters(jsObject: any): any {
    return buildDotNetMeasureFromImageParametersGenerated(jsObject);
}

export function buildJsMeasureFromImageParameters(dotNetObject: any): any {
    return buildJsMeasureFromImageParametersGenerated(dotNetObject);
}
