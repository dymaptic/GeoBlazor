import { buildDotNetGraphApplyEditsPropertiesGenerated } from './graphApplyEditsProperties.gb';
import { buildJsGraphApplyEditsPropertiesGenerated } from './graphApplyEditsProperties.gb';

export function buildDotNetGraphApplyEditsProperties(jsObject: any): any {
    return buildDotNetGraphApplyEditsPropertiesGenerated(jsObject);
}

export function buildJsGraphApplyEditsProperties(dotNetObject: any): any {
    return buildJsGraphApplyEditsPropertiesGenerated(dotNetObject);
}
