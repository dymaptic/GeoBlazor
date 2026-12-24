import { buildDotNetRequestProxyRuleConfigGenerated } from './requestProxyRuleConfig.gb';
import { buildJsRequestProxyRuleConfigGenerated } from './requestProxyRuleConfig.gb';

export function buildDotNetRequestProxyRuleConfig(jsObject: any): any {
    return buildDotNetRequestProxyRuleConfigGenerated(jsObject);
}

export function buildJsRequestProxyRuleConfig(dotNetObject: any): any {
    return buildJsRequestProxyRuleConfigGenerated(dotNetObject);
}
