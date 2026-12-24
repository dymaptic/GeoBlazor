import { buildDotNetWorkersLoaderConfigGenerated } from './workersLoaderConfig.gb';
import { buildJsWorkersLoaderConfigGenerated } from './workersLoaderConfig.gb';

export function buildDotNetWorkersLoaderConfig(jsObject: any): any {
    return buildDotNetWorkersLoaderConfigGenerated(jsObject);
}

export function buildJsWorkersLoaderConfig(dotNetObject: any): any {
    return buildJsWorkersLoaderConfigGenerated(dotNetObject);
}
