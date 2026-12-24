import { buildDotNetExportOptionGenerated } from './exportOption.gb';
import { buildJsExportOptionGenerated } from './exportOption.gb';

export function buildDotNetExportOption(jsObject: any): any {
    return buildDotNetExportOptionGenerated(jsObject);
}

export function buildJsExportOption(dotNetObject: any): any {
    return buildJsExportOptionGenerated(dotNetObject);
}
