import { buildJsGraphQueryStreamingGenerated } from './graphQueryStreaming.gb';
import { buildDotNetGraphQueryStreamingGenerated } from './graphQueryStreaming.gb';

export function buildDotNetGraphQueryStreaming(jsObject: any): any {
    return buildDotNetGraphQueryStreamingGenerated(jsObject);
}

export function buildJsGraphQueryStreaming(dotNetObject: any): any {
    return buildJsGraphQueryStreamingGenerated(dotNetObject);
}
