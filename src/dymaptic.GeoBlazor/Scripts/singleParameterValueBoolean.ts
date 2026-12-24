import { buildDotNetSingleParameterValueBooleanGenerated } from './singleParameterValueBoolean.gb';
import { buildJsSingleParameterValueBooleanGenerated } from './singleParameterValueBoolean.gb';

export function buildDotNetSingleParameterValueBoolean(jsObject: any): any {
    return buildDotNetSingleParameterValueBooleanGenerated(jsObject);
}

export function buildJsSingleParameterValueBoolean(dotNetObject: any): any {
    return buildJsSingleParameterValueBooleanGenerated(dotNetObject);
}
