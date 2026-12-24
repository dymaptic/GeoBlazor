import { buildDotNetPixelSpaceLocationGenerated } from './pixelSpaceLocation.gb';
import { buildJsPixelSpaceLocationGenerated } from './pixelSpaceLocation.gb';

export function buildDotNetPixelSpaceLocation(jsObject: any): any {
    return buildDotNetPixelSpaceLocationGenerated(jsObject);
}

export function buildJsPixelSpaceLocation(dotNetObject: any): any {
    return buildJsPixelSpaceLocationGenerated(dotNetObject);
}
