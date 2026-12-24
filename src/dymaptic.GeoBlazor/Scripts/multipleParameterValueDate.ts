import { buildDotNetMultipleParameterValueDateGenerated } from './multipleParameterValueDate.gb';
import { buildJsMultipleParameterValueDateGenerated } from './multipleParameterValueDate.gb';

export function buildDotNetMultipleParameterValueDate(jsObject: any): any {
    return buildDotNetMultipleParameterValueDateGenerated(jsObject);
}

export function buildJsMultipleParameterValueDate(dotNetObject: any): any {
    return buildJsMultipleParameterValueDateGenerated(dotNetObject);
}
