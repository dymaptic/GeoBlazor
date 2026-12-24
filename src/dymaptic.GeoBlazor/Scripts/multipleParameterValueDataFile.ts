import { buildDotNetMultipleParameterValueDataFileGenerated } from './multipleParameterValueDataFile.gb';
import { buildJsMultipleParameterValueDataFileGenerated } from './multipleParameterValueDataFile.gb';

export function buildDotNetMultipleParameterValueDataFile(jsObject: any): any {
    return buildDotNetMultipleParameterValueDataFileGenerated(jsObject);
}

export function buildJsMultipleParameterValueDataFile(dotNetObject: any): any {
    return buildJsMultipleParameterValueDataFileGenerated(dotNetObject);
}
