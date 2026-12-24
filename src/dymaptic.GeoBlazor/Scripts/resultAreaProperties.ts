import { buildDotNetResultAreaPropertiesGenerated } from './resultAreaProperties.gb';
import { buildJsResultAreaPropertiesGenerated } from './resultAreaProperties.gb';

export function buildDotNetResultAreaProperties(jsObject: any): any {
    return buildDotNetResultAreaPropertiesGenerated(jsObject);
}

export function buildJsResultAreaProperties(dotNetObject: any): any {
    return buildJsResultAreaPropertiesGenerated(dotNetObject);
}
