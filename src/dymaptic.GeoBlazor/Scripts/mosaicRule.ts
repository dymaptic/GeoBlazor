import { buildJsMosaicRuleGenerated } from './mosaicRule.gb';
import { buildDotNetMosaicRuleGenerated } from './mosaicRule.gb';

// override generated code in this file

export function buildJsMosaicRule(dotNetObject: any): any {
    return buildJsMosaicRuleGenerated(dotNetObject);
}

export function buildDotNetMosaicRule(jsObject: any): any {
    return buildDotNetMosaicRuleGenerated(jsObject);
}
