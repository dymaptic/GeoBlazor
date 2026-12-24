import { hasValue } from './geoBlazor';

export async function buildDotNetEditingEdits(jsObject: any, layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetEditingEditsGenerated } = await import('./editingEdits.gb');

    return await buildDotNetEditingEditsGenerated(jsObject, layerId, viewId);
}

// The generated builder switches on `dotNetObject.geoBlazorClassName`, but the C# `Edits` union crosses
// without that marker (union arms are written as the arm's own value, so no marker survives). The switch
// therefore matched nothing and the raw .NET DTO went to ArcGIS as the edits argument: `applyEdits`
// accepted it, reported success, and changed nothing — which is how a delete of 2000 features left all
// 2000 in place. The shape is unambiguous, so name it and let the generated builder do the rest.
export async function buildJsEditingEdits(dotNetObject: any, layerId: string | null,
    viewId: string | null): Promise<any> {
    if (hasValue(dotNetObject)
        && !hasValue(dotNetObject.geoBlazorClassName)
        && isEditingEditsShape(dotNetObject)) {
        dotNetObject.geoBlazorClassName = 'EditingEdits';
    }

    const { buildJsEditingEditsGenerated } = await import('./editingEdits.gb');

    return await buildJsEditingEditsGenerated(dotNetObject, layerId, viewId);
}

// Only `EditingEdits` carries these collections; `ServiceEdits` carries layers with nested edits.
function isEditingEditsShape(dotNetObject: any): boolean {
    return hasValue(dotNetObject.addFeatures)
        || hasValue(dotNetObject.deleteFeatures)
        || hasValue(dotNetObject.updateFeatures)
        || hasValue(dotNetObject.addAttachments)
        || hasValue(dotNetObject.updateAttachments)
        || hasValue(dotNetObject.deleteAttachments);
}
