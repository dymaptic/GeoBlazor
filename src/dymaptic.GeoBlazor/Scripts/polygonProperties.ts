import { buildDotNetPolygonPropertiesGenerated } from './polygonProperties.gb';
import { buildJsPolygonPropertiesGenerated } from './polygonProperties.gb';

export function buildDotNetPolygonProperties(jsObject: any): any {
    return buildDotNetPolygonPropertiesGenerated(jsObject);
}

export function buildJsPolygonProperties(dotNetObject: any): any {
    return buildJsPolygonPropertiesGenerated(dotNetObject);
}
