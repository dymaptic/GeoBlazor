import { buildDotNetGraphQueryStreamingPropertiesGenerated } from './graphQueryStreamingProperties.gb';
import { buildJsGraphQueryStreamingPropertiesGenerated } from './graphQueryStreamingProperties.gb';

export function buildDotNetGraphQueryStreamingProperties(jsObject: any): any {
    return buildDotNetGraphQueryStreamingPropertiesGenerated(jsObject);
}

export function buildJsGraphQueryStreamingProperties(dotNetObject: any): any {
    return buildJsGraphQueryStreamingPropertiesGenerated(dotNetObject);
}
