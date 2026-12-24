import type SharedTemplate from '@arcgis/core/editing/sharedTemplates/SharedTemplate';
import SharedTemplateGenerated from './sharedTemplate.gb';
export async function buildDotNetSharedTemplate(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSharedTemplateGenerated } = await import('./sharedTemplate.gb');
    return await buildDotNetSharedTemplateGenerated(jsObject, layerId, viewId);
}

export async function buildJsSharedTemplate(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSharedTemplateGenerated } = await import('./sharedTemplate.gb');
    return await buildJsSharedTemplateGenerated(dotNetObject, layerId, viewId);
}

export default class SharedTemplateWrapper extends SharedTemplateGenerated {

    constructor(component: SharedTemplate) {
        super(component);
    }

}
