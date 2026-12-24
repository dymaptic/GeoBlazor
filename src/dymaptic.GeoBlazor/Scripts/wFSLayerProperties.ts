import { buildDotNetWFSLayerPropertiesGenerated } from './wFSLayerProperties.gb';
import { buildJsWFSLayerPropertiesGenerated } from './wFSLayerProperties.gb';

export function buildDotNetWFSLayerProperties(jsObject: any): any {
    return buildDotNetWFSLayerPropertiesGenerated(jsObject);
}

export function buildJsWFSLayerProperties(dotNetObject: any): any {
    return buildJsWFSLayerPropertiesGenerated(dotNetObject);
}
