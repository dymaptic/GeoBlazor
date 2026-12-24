import { buildJsResultAreaPropertiesExtendGenerated } from './resultAreaPropertiesExtend.gb';
import { buildDotNetResultAreaPropertiesExtendGenerated } from './resultAreaPropertiesExtend.gb';

export function buildJsResultAreaPropertiesExtend(dotNetObject: any): any {
    return buildJsResultAreaPropertiesExtendGenerated(dotNetObject);
}     

export function buildDotNetResultAreaPropertiesExtend(jsObject: any): any {
    return buildDotNetResultAreaPropertiesExtendGenerated(jsObject);
}
