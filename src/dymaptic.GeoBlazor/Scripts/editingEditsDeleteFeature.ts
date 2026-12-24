import { hasValue } from './geoBlazor';
import { buildJsEditingEditsDeleteFeatureGenerated } from './editingEditsDeleteFeature.gb';
import { buildDotNetEditingEditsDeleteFeatureGenerated } from './editingEditsDeleteFeature.gb';
import { buildJsGraphic } from './graphic';
import { buildJsFeatureIdentifier } from './featureIdentifier';

export function buildDotNetEditingEditsDeleteFeature(jsObject: any, layerId: string | null,
    viewId: string | null): any {
    return buildDotNetEditingEditsDeleteFeatureGenerated(jsObject, layerId, viewId);
}

// `Edits.deleteFeatures` is the union `Graphic[] | FeatureIdentifier[] | objectIds | where` in ArcGIS
// 5.x, and the union takes the collection itself. The C# `EditingEditsDeleteFeature` union carries
// `UnionConverter`, which likewise writes the arm's own value rather than a named wrapper — so the
// generated builder, which looks for `editingEditsDeleteFeatureGraphicCollection` on an object, found
// nothing and handed ArcGIS an empty object. ArcGIS then ignored the delete silently: the features
// stayed on the layer while `applyEdits` reported success.
export function buildJsEditingEditsDeleteFeature(dotNetObject: any, layerId: string | null,
    viewId: string | null): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (Array.isArray(dotNetObject)) {
        return dotNetObject.map(i => buildDeleteFeatureArm(i));
    }

    // The wrapper shape, kept for the arm names the generated builder understands.
    return buildJsEditingEditsDeleteFeatureGenerated(dotNetObject, layerId, viewId);
}

// A delete arm is either a Graphic or a FeatureIdentifier. They are told apart by shape, because a
// serialized Graphic carries a geometry or attributes while an identifier carries only an object or
// global id.
function buildDeleteFeatureArm(arm: any): any {
    if (!hasValue(arm)) {
        return null;
    }

    if (hasValue(arm.geometry) || hasValue(arm.attributes)) {
        return buildJsGraphic(arm);
    }

    if (hasValue(arm.objectId) || hasValue(arm.globalId)) {
        return buildJsFeatureIdentifier(arm);
    }

    return buildJsGraphic(arm);
}
