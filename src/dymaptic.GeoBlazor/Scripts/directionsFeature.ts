import { buildDotNetDirectionsFeatureGenerated } from './directionsFeature.gb';
import { buildJsDirectionsFeatureGenerated } from './directionsFeature.gb';

export function buildDotNetDirectionsFeature(jsObject: any): any {
    return buildDotNetDirectionsFeatureGenerated(jsObject);
}

export function buildJsDirectionsFeature(dotNetObject: any): any {
    return buildJsDirectionsFeatureGenerated(dotNetObject);
}
