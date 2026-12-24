// override generated code in this file
import FieldColumnGenerated from './fieldColumn.gb';
import type FieldColumn from '@arcgis/core/widgets/FeatureTable/FieldColumn';

export default class FieldColumnWrapper extends FieldColumnGenerated {

    constructor(component: FieldColumn) {
        super(component);
    }

}

export async function buildDotNetFieldColumn(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetFieldColumnGenerated } = await import('./fieldColumn.gb');
    return await buildDotNetFieldColumnGenerated(jsObject, layerId, viewId);
}

export async function buildJsFieldColumn(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsFieldColumnGenerated } = await import('./fieldColumn.gb');
    return await buildJsFieldColumnGenerated(dotNetObject, layerId, viewId);
}
