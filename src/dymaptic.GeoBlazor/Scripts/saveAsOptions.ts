import { buildDotNetSaveAsOptionsGenerated } from './saveAsOptions.gb';
import { buildJsSaveAsOptionsGenerated } from './saveAsOptions.gb';

export function buildDotNetSaveAsOptions(jsObject: any): any {
    return buildDotNetSaveAsOptionsGenerated(jsObject);
}

export function buildJsSaveAsOptions(dotNetObject: any): any {
    return buildJsSaveAsOptionsGenerated(dotNetObject);
}
