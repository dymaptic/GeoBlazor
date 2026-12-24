import { buildDotNetCodecsGenerated } from './codecs.gb';
import { buildJsCodecsGenerated } from './codecs.gb';

export function buildDotNetCodecs(jsObject: any): any {
    return buildDotNetCodecsGenerated(jsObject);
}

export function buildJsCodecs(dotNetObject: any): any {
    return buildJsCodecsGenerated(dotNetObject);
}
