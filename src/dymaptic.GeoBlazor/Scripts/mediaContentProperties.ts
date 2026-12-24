import { buildDotNetMediaContentPropertiesGenerated } from './mediaContentProperties.gb';
import { buildJsMediaContentPropertiesGenerated } from './mediaContentProperties.gb';

export function buildDotNetMediaContentProperties(jsObject: any): any {
    return buildDotNetMediaContentPropertiesGenerated(jsObject);
}

export function buildJsMediaContentProperties(dotNetObject: any): any {
    return buildJsMediaContentPropertiesGenerated(dotNetObject);
}
