import { buildDotNetMapImageGenerated } from './mapImage.gb';
import { buildJsMapImageGenerated } from './mapImage.gb';

export function buildDotNetMapImage(jsObject: any): any {
    return buildDotNetMapImageGenerated(jsObject);
}

export function buildJsMapImage(dotNetObject: any): any {
    return buildJsMapImageGenerated(dotNetObject);
}
