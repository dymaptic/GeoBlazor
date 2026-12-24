import { buildDotNetBasemapSessionConfigGenerated } from './basemapSessionConfig.gb';
import { buildJsBasemapSessionConfigGenerated } from './basemapSessionConfig.gb';

export function buildDotNetBasemapSessionConfig(jsObject: any): any {
    return buildDotNetBasemapSessionConfigGenerated(jsObject);
}

export function buildJsBasemapSessionConfig(dotNetObject: any): any {
    return buildJsBasemapSessionConfigGenerated(dotNetObject);
}
