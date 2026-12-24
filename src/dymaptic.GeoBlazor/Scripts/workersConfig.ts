import { buildJsWorkersConfigGenerated } from './workersConfig.gb';
import { buildDotNetWorkersConfigGenerated } from './workersConfig.gb';

export function buildDotNetWorkersConfig(jsObject: any): any {
    return buildDotNetWorkersConfigGenerated(jsObject);
}

export function buildJsWorkersConfig(dotNetObject: any): any {
    return buildJsWorkersConfigGenerated(dotNetObject);
}
