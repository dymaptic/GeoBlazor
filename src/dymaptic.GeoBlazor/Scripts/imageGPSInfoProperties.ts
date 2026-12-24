import { buildDotNetImageGPSInfoPropertiesGenerated } from './imageGPSInfoProperties.gb';
import { buildJsImageGPSInfoPropertiesGenerated } from './imageGPSInfoProperties.gb';

export function buildDotNetImageGPSInfoProperties(jsObject: any): any {
    return buildDotNetImageGPSInfoPropertiesGenerated(jsObject);
}

export function buildJsImageGPSInfoProperties(dotNetObject: any): any {
    return buildJsImageGPSInfoPropertiesGenerated(dotNetObject);
}
