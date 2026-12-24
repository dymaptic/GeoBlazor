import { buildDotNetPolylineBarrierPropertiesGenerated } from './polylineBarrierProperties.gb';
import { buildJsPolylineBarrierPropertiesGenerated } from './polylineBarrierProperties.gb';

export function buildDotNetPolylineBarrierProperties(jsObject: any): any {
    return buildDotNetPolylineBarrierPropertiesGenerated(jsObject);
}

export function buildJsPolylineBarrierProperties(dotNetObject: any): any {
    return buildJsPolylineBarrierPropertiesGenerated(dotNetObject);
}
