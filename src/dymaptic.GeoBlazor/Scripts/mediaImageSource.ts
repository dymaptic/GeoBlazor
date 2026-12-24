import { buildJsMediaImageSourceGenerated } from './mediaImageSource.gb';
import { buildDotNetMediaImageSourceGenerated } from './mediaImageSource.gb';

export function buildDotNetMediaImageSource(jsObject: any): any {
    return buildDotNetMediaImageSourceGenerated(jsObject);
}

export function buildJsMediaImageSource(dotNetObject: any): any {
    return buildJsMediaImageSourceGenerated(dotNetObject);
}
