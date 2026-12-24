// override generated code in this file
import RelationshipColumnGenerated from './relationshipColumn.gb';
import type RelationshipColumn from '@arcgis/core/widgets/FeatureTable/RelationshipColumn';

export default class RelationshipColumnWrapper extends RelationshipColumnGenerated {

    constructor(component: RelationshipColumn) {
        super(component);
    }

}

export async function buildDotNetRelationshipColumn(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetRelationshipColumnGenerated } = await import('./relationshipColumn.gb');
    return await buildDotNetRelationshipColumnGenerated(jsObject, layerId, viewId);
}

export async function buildJsRelationshipColumn(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsRelationshipColumnGenerated } = await import('./relationshipColumn.gb');
    return await buildJsRelationshipColumnGenerated(dotNetObject, layerId, viewId);
}
