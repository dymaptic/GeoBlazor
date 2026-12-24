import { buildDotNetPolylinePropertiesGenerated } from './polylineProperties.gb';
import { buildJsPolylinePropertiesGenerated } from './polylineProperties.gb';

export function buildDotNetPolylineProperties(jsObject: any): any {
    return buildDotNetPolylinePropertiesGenerated(jsObject);
}

export function buildJsPolylineProperties(dotNetObject: any): any {
    return buildJsPolylinePropertiesGenerated(dotNetObject);
}
