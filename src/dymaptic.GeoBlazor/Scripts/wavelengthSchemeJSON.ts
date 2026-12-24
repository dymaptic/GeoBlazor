import { buildJsWavelengthSchemeJSONGenerated } from './wavelengthSchemeJSON.gb';
import { buildDotNetWavelengthSchemeJSONGenerated } from './wavelengthSchemeJSON.gb';

export function buildDotNetWavelengthSchemeJSON(jsObject: any): any {
    return buildDotNetWavelengthSchemeJSONGenerated(jsObject);
}

export function buildJsWavelengthSchemeJSON(dotNetObject: any): any {
    return buildJsWavelengthSchemeJSONGenerated(dotNetObject);
}
