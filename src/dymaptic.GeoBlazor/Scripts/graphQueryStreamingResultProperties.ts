import { buildDotNetGraphQueryStreamingResultPropertiesGenerated } from './graphQueryStreamingResultProperties.gb';
import { buildJsGraphQueryStreamingResultPropertiesGenerated } from './graphQueryStreamingResultProperties.gb';

export function buildDotNetGraphQueryStreamingResultProperties(jsObject: any): any {
    return buildDotNetGraphQueryStreamingResultPropertiesGenerated(jsObject);
}

export function buildJsGraphQueryStreamingResultProperties(dotNetObject: any): any {
    return buildJsGraphQueryStreamingResultPropertiesGenerated(dotNetObject);
}
