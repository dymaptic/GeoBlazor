import { buildDotNetGraphQueryStreamingResultGenerated } from './graphQueryStreamingResult.gb';
import { buildJsGraphQueryStreamingResultGenerated } from './graphQueryStreamingResult.gb';

export function buildDotNetGraphQueryStreamingResult(jsObject: any): any {
    return buildDotNetGraphQueryStreamingResultGenerated(jsObject);
}

export function buildJsGraphQueryStreamingResult(dotNetObject: any): any {
    return buildJsGraphQueryStreamingResultGenerated(dotNetObject);
}
