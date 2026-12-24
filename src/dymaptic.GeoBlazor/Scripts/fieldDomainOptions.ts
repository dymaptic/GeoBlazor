import { buildDotNetFieldDomainOptionsGenerated } from './fieldDomainOptions.gb';
import { buildJsFieldDomainOptionsGenerated } from './fieldDomainOptions.gb';

export function buildDotNetFieldDomainOptions(jsObject: any, layerId: string | null, viewId: string | null): any {
    return buildDotNetFieldDomainOptionsGenerated(jsObject, layerId, viewId);
}

export function buildJsFieldDomainOptions(dotNetObject: any, layerId: string | null, viewId: string | null): any {
    return buildJsFieldDomainOptionsGenerated(dotNetObject, layerId, viewId);
}
