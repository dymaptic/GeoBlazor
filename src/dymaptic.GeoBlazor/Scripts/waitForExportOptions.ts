import { buildDotNetWaitForExportOptionsGenerated } from './waitForExportOptions.gb';
import { buildJsWaitForExportOptionsGenerated } from './waitForExportOptions.gb';

export function buildDotNetWaitForExportOptions(jsObject: any): any {
    return buildDotNetWaitForExportOptionsGenerated(jsObject);
}

export function buildJsWaitForExportOptions(dotNetObject: any): any {
    return buildJsWaitForExportOptionsGenerated(dotNetObject);
}
