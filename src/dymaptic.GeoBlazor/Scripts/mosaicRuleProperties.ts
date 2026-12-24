import { buildDotNetMosaicRulePropertiesGenerated } from './mosaicRuleProperties.gb';
import { buildJsMosaicRulePropertiesGenerated } from './mosaicRuleProperties.gb';

export function buildDotNetMosaicRuleProperties(jsObject: any): any {
    return buildDotNetMosaicRulePropertiesGenerated(jsObject);
}

export function buildJsMosaicRuleProperties(dotNetObject: any): any {
    return buildJsMosaicRulePropertiesGenerated(dotNetObject);
}
