import { buildDotNetSingleParameterValueDoubleGenerated } from './singleParameterValueDouble.gb';
import { buildJsSingleParameterValueDoubleGenerated } from './singleParameterValueDouble.gb';

export function buildDotNetSingleParameterValueDouble(jsObject: any): any {
    return buildDotNetSingleParameterValueDoubleGenerated(jsObject);
}

export function buildJsSingleParameterValueDouble(dotNetObject: any): any {
    return buildJsSingleParameterValueDoubleGenerated(dotNetObject);
}
