import { buildDotNetSizeVariablePropertiesGenerated } from './sizeVariableProperties.gb';
import { buildJsSizeVariablePropertiesGenerated } from './sizeVariableProperties.gb';

export function buildDotNetSizeVariableProperties(jsObject: any): any {
    return buildDotNetSizeVariablePropertiesGenerated(jsObject);
}

export function buildJsSizeVariableProperties(dotNetObject: any): any {
    return buildJsSizeVariablePropertiesGenerated(dotNetObject);
}
