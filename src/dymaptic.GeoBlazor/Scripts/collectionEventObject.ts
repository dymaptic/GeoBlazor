// override generated code in this file
import CollectionEventObjectGenerated from './collectionEventObject.gb';
import type {CollectionEventObject} from '@arcgis/core/core/Collection';

export default class CollectionEventObjectWrapper extends CollectionEventObjectGenerated {

    constructor(component: CollectionEventObject<any>) {
        super(component);
    }

}

export async function buildDotNetCollectionEventObject(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetCollectionEventObjectGenerated } = await import('./collectionEventObject.gb');
    return await buildDotNetCollectionEventObjectGenerated(jsObject, layerId, viewId);
}

export async function buildJsCollectionEventObject(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsCollectionEventObjectGenerated } = await import('./collectionEventObject.gb');
    return await buildJsCollectionEventObjectGenerated(dotNetObject, layerId, viewId);
}
