import { buildJsTickConfigGenerated } from './tickConfig.gb';
import { buildDotNetTickConfigGenerated } from './tickConfig.gb';

export function buildJsTickConfig(dotNetObject: any): any {
    return buildJsTickConfigGenerated(dotNetObject);
}

export function buildDotNetTickConfig(jsObject: any): any {
    return buildDotNetTickConfigGenerated(jsObject);
}
