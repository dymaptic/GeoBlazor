// override generated code in this file
import SubtypeSublayerFieldsIndexGenerated from './subtypeSublayerFieldsIndex.gb';

export default class SubtypeSublayerFieldsIndexWrapper extends SubtypeSublayerFieldsIndexGenerated {

    constructor(component: any) {
        super(component);
    }

}

export async function buildDotNetSubtypeSublayerFieldsIndex(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetSubtypeSublayerFieldsIndexGenerated } = await import('./subtypeSublayerFieldsIndex.gb');
    return await buildDotNetSubtypeSublayerFieldsIndexGenerated(jsObject, layerId, viewId);
}

export async function buildJsSubtypeSublayerFieldsIndex(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsSubtypeSublayerFieldsIndexGenerated } = await import('./subtypeSublayerFieldsIndex.gb');
    return await buildJsSubtypeSublayerFieldsIndexGenerated(dotNetObject, layerId, viewId);
}
