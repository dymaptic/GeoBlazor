import { buildJsApiKeysConfigGenerated } from './apiKeysConfig.gb';
import { buildDotNetApiKeysConfigGenerated } from './apiKeysConfig.gb';

export function buildDotNetApiKeysConfig(jsObject: any): any {
    return buildDotNetApiKeysConfigGenerated(jsObject);
}

export function buildJsApiKeysConfig(dotNetObject: any): any {
    return buildJsApiKeysConfigGenerated(dotNetObject);
}
