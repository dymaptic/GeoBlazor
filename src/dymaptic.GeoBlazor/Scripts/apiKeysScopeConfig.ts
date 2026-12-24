import { buildDotNetApiKeysScopeConfigGenerated } from './apiKeysScopeConfig.gb';
import { buildJsApiKeysScopeConfigGenerated } from './apiKeysScopeConfig.gb';

export function buildDotNetApiKeysScopeConfig(jsObject: any): any {
    return buildDotNetApiKeysScopeConfigGenerated(jsObject);
}

export function buildJsApiKeysScopeConfig(dotNetObject: any): any {
    return buildJsApiKeysScopeConfigGenerated(dotNetObject);
}
