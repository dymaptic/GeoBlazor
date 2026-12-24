import { buildDotNetSceneSaveAsOptionsGenerated } from './sceneSaveAsOptions.gb';
import { buildJsSceneSaveAsOptionsGenerated } from './sceneSaveAsOptions.gb';

export function buildDotNetSceneSaveAsOptions(jsObject: any): any {
    return buildDotNetSceneSaveAsOptionsGenerated(jsObject);
}

export function buildJsSceneSaveAsOptions(dotNetObject: any): any {
    return buildJsSceneSaveAsOptionsGenerated(dotNetObject);
}
