import { buildDotNetKMLMapImageGenerated } from './kMLMapImage.gb';
import { buildJsKMLMapImageGenerated } from './kMLMapImage.gb';

export function buildDotNetKMLMapImage(jsObject: any): any {
    return buildDotNetKMLMapImageGenerated(jsObject);
}

export function buildJsKMLMapImage(dotNetObject: any): any {
    return buildJsKMLMapImageGenerated(dotNetObject);
}
