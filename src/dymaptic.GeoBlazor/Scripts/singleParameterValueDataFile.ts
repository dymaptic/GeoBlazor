import { buildDotNetSingleParameterValueDataFileGenerated } from './singleParameterValueDataFile.gb';
import { buildJsSingleParameterValueDataFileGenerated } from './singleParameterValueDataFile.gb';

export function buildDotNetSingleParameterValueDataFile(jsObject: any): any {
    return buildDotNetSingleParameterValueDataFileGenerated(jsObject);
}

export function buildJsSingleParameterValueDataFile(dotNetObject: any): any {
    return buildJsSingleParameterValueDataFileGenerated(dotNetObject);
}
