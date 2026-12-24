import { buildDotNetRequestOptionsBodyGenerated } from './requestOptionsBody.gb';
import { buildJsRequestOptionsBodyGenerated } from './requestOptionsBody.gb';

export function buildDotNetRequestOptionsBody(jsObject: any): any {
    return buildDotNetRequestOptionsBodyGenerated(jsObject);
}

export function buildJsRequestOptionsBody(dotNetObject: any): any {
    return buildJsRequestOptionsBodyGenerated(dotNetObject);
}
