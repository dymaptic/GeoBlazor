import { buildJsSessionsConfigGenerated } from './sessionsConfig.gb';
import { buildDotNetSessionsConfigGenerated } from './sessionsConfig.gb';

export function buildDotNetSessionsConfig(jsObject: any): any {
    return buildDotNetSessionsConfigGenerated(jsObject);
}

export function buildJsSessionsConfig(dotNetObject: any): any {
    return buildJsSessionsConfigGenerated(dotNetObject);
}
