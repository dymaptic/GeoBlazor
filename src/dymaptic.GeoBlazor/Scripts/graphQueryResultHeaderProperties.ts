import { buildDotNetGraphQueryResultHeaderPropertiesGenerated } from './graphQueryResultHeaderProperties.gb';
import { buildJsGraphQueryResultHeaderPropertiesGenerated } from './graphQueryResultHeaderProperties.gb';

export function buildDotNetGraphQueryResultHeaderProperties(jsObject: any): any {
    return buildDotNetGraphQueryResultHeaderPropertiesGenerated(jsObject);
}

export function buildJsGraphQueryResultHeaderProperties(dotNetObject: any): any {
    return buildJsGraphQueryResultHeaderPropertiesGenerated(dotNetObject);
}
