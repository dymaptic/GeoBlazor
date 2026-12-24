import { buildJsCIMFixedColorRampGenerated } from './cIMFixedColorRamp.gb';
import { buildDotNetCIMFixedColorRampGenerated } from './cIMFixedColorRamp.gb';

export function buildDotNetCIMFixedColorRamp(jsObject: any): any {
    return buildDotNetCIMFixedColorRampGenerated(jsObject);
}

export function buildJsCIMFixedColorRamp(dotNetObject: any): any {
    return buildJsCIMFixedColorRampGenerated(dotNetObject);
}
