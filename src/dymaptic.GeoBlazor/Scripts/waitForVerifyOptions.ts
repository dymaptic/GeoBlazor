import { buildDotNetWaitForVerifyOptionsGenerated } from './waitForVerifyOptions.gb';
import { buildJsWaitForVerifyOptionsGenerated } from './waitForVerifyOptions.gb';

export function buildDotNetWaitForVerifyOptions(jsObject: any): any {
    return buildDotNetWaitForVerifyOptionsGenerated(jsObject);
}

export function buildJsWaitForVerifyOptions(dotNetObject: any): any {
    return buildJsWaitForVerifyOptionsGenerated(dotNetObject);
}
