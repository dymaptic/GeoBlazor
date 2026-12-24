import {hasValue} from './geoBlazor';
import {buildDotNetGraphic} from './graphic';
import {buildDotNetSpatialReference} from './spatialReference';

export function buildDotNetEditsResult(jsObject: any, layerId: string | null, viewId: string | null): any {
    const dnResult: any = {
        addFeatureResults: jsObject.addFeatureResults,
        deleteFeatureResults: jsObject.deleteFeatureResults,
        updateFeatureResults: jsObject.updateFeatureResults,
        addAttachmentResults: jsObject.addAttachmentResults,
        updateAttachmentResults: jsObject.updateAttachmentResults,
        deleteAttachmentResults: jsObject.deleteAttachmentResults
    };

    if (hasValue(jsObject.editedFeatureResults)) {
        dnResult.editedFeatureResults = jsObject.editedFeatureResults!.map(r => {
            const dnEditedFeatureResult: any = {
                layerId: r.layerId
            };
            if (hasValue(r.editedFeatures.adds)) {
                dnEditedFeatureResult.adds = r.editedFeatures.adds!.map(f => buildDotNetGraphic(f, layerId, viewId));
            }
            if (hasValue(r.editedFeatures.deletes)) {
                dnEditedFeatureResult.deletes = r.editedFeatures.deletes!.map(f => 
                    buildDotNetGraphic(f, layerId, viewId));
            }
            if (hasValue(r.editedFeatures.updates)) {
                dnEditedFeatureResult.updates = [];
                for (let i = 0; i < r.editedFeatures.updates!.length; i++) {
                    const jsFeature = r.editedFeatures.updates![i];
                    dnEditedFeatureResult.updates.push({
                        original: jsFeature.original?.map(f => buildDotNetGraphic(f, layerId, viewId)),
                        current: jsFeature.current?.map(f => buildDotNetGraphic(f, layerId, viewId))
                    });
                }
            }
            if (hasValue(r.editedFeatures.spatialReference)) {
                dnEditedFeatureResult.spatialReference =
                    buildDotNetSpatialReference(r.editedFeatures.spatialReference!);
            }

            return dnEditedFeatureResult;
        });
    }
    return dnResult;
}
export async function buildJsEditsResult(_dotNetObject: any): Promise<any> {
    // N/A
}
