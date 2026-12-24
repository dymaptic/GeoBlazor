import { buildJsFlagPropertyGenerated } from './flagProperty.gb';
import { buildDotNetFlagPropertyGenerated } from './flagProperty.gb';

export function buildJsFlagProperty(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFlagPropertyGenerated(dotNetObject, layerId, viewId);
}     

export function buildDotNetFlagProperty(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFlagPropertyGenerated(jsObject, layerId, viewId);
}
