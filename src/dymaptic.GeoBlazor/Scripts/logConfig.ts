import { buildDotNetLogConfigGenerated } from './logConfig.gb';
import { buildJsLogConfigGenerated } from './logConfig.gb';

export function buildDotNetLogConfig(jsObject: any): any {
    return buildDotNetLogConfigGenerated(jsObject);
}

export function buildJsLogConfig(dotNetObject: any): any {
    return buildJsLogConfigGenerated(dotNetObject);
}
