import { buildDotNetImageBinarySourceGenerated } from './imageBinarySource.gb';
import { buildJsImageBinarySourceGenerated } from './imageBinarySource.gb';

export function buildDotNetImageBinarySource(jsObject: any): any {
    return buildDotNetImageBinarySourceGenerated(jsObject);
}

export function buildJsImageBinarySource(dotNetObject: any): any {
    return buildJsImageBinarySourceGenerated(dotNetObject);
}
