import { buildDotNetWebdocSaveAsOptionsGenerated } from './webdocSaveAsOptions.gb';
import { buildJsWebdocSaveAsOptionsGenerated } from './webdocSaveAsOptions.gb';

export function buildDotNetWebdocSaveAsOptions(jsObject: any): any {
    return buildDotNetWebdocSaveAsOptionsGenerated(jsObject);
}

export function buildJsWebdocSaveAsOptions(dotNetObject: any): any {
    return buildJsWebdocSaveAsOptionsGenerated(dotNetObject);
}
