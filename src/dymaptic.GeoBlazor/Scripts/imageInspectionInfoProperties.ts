import { buildDotNetImageInspectionInfoPropertiesGenerated } from './imageInspectionInfoProperties.gb';
import { buildJsImageInspectionInfoPropertiesGenerated } from './imageInspectionInfoProperties.gb';

export function buildDotNetImageInspectionInfoProperties(jsObject: any): any {
    return buildDotNetImageInspectionInfoPropertiesGenerated(jsObject);
}

export function buildJsImageInspectionInfoProperties(dotNetObject: any): any {
    return buildJsImageInspectionInfoPropertiesGenerated(dotNetObject);
}
