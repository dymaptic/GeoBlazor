import { buildDotNetLayoutOptionGenerated } from './layoutOption.gb';
import { buildJsLayoutOptionGenerated } from './layoutOption.gb';

export function buildDotNetLayoutOption(jsObject: any): any {
    return buildDotNetLayoutOptionGenerated(jsObject);
}

export function buildJsLayoutOption(dotNetObject: any): any {
    return buildJsLayoutOptionGenerated(dotNetObject);
}
