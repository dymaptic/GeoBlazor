import { buildDotNetTopFeaturesQueryPropertiesGenerated } from './topFeaturesQueryProperties.gb';
import { buildJsTopFeaturesQueryPropertiesGenerated } from './topFeaturesQueryProperties.gb';

export function buildDotNetTopFeaturesQueryProperties(jsObject: any): any {
    return buildDotNetTopFeaturesQueryPropertiesGenerated(jsObject);
}

export function buildJsTopFeaturesQueryProperties(dotNetObject: any): any {
    return buildJsTopFeaturesQueryPropertiesGenerated(dotNetObject);
}
