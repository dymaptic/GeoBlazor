import { buildDotNetWMTSStylePropertiesGenerated } from './wMTSStyleProperties.gb';
import { buildJsWMTSStylePropertiesGenerated } from './wMTSStyleProperties.gb';

export function buildDotNetWMTSStyleProperties(jsObject: any): any {
    return buildDotNetWMTSStylePropertiesGenerated(jsObject);
}

export function buildJsWMTSStyleProperties(dotNetObject: any): any {
    return buildJsWMTSStylePropertiesGenerated(dotNetObject);
}
