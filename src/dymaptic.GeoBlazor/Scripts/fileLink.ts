// override generated code in this file
import FileLinkGenerated from './fileLink.gb';
import type FileLink from '@arcgis/core/widgets/Print/FileLink';

export default class FileLinkWrapper extends FileLinkGenerated {

    constructor(component: FileLink) {
        super(component);
    }

}

export async function buildDotNetFileLink(jsObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildDotNetFileLinkGenerated } = await import('./fileLink.gb');
    return await buildDotNetFileLinkGenerated(jsObject, layerId, viewId);
}

export async function buildJsFileLink(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsFileLinkGenerated } = await import('./fileLink.gb');
    return await buildJsFileLinkGenerated(dotNetObject, layerId, viewId);
}
