import { buildDotNetMultipointPropertiesGenerated } from './multipointProperties.gb';
import { buildJsMultipointPropertiesGenerated } from './multipointProperties.gb';

export function buildDotNetMultipointProperties(jsObject: any): any {
    return buildDotNetMultipointPropertiesGenerated(jsObject);
}

export function buildJsMultipointProperties(dotNetObject: any): any {
    return buildJsMultipointPropertiesGenerated(dotNetObject);
}
