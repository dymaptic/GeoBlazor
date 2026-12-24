import { buildDotNetExportGLTFOptionsGenerated } from './exportGLTFOptions.gb';
import { buildJsExportGLTFOptionsGenerated } from './exportGLTFOptions.gb';

export function buildDotNetExportGLTFOptions(jsObject: any): any {
    return buildDotNetExportGLTFOptionsGenerated(jsObject);
}

export function buildJsExportGLTFOptions(dotNetObject: any): any {
    return buildJsExportGLTFOptionsGenerated(dotNetObject);
}
