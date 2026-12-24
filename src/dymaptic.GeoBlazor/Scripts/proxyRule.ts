import { buildDotNetProxyRuleGenerated } from './proxyRule.gb';
import { buildJsProxyRuleGenerated } from './proxyRule.gb';

export function buildDotNetProxyRule(jsObject: any): any {
    return buildDotNetProxyRuleGenerated(jsObject);
}

export function buildJsProxyRule(dotNetObject: any): any {
    return buildJsProxyRuleGenerated(dotNetObject);
}
