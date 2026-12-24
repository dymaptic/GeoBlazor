import { buildDotNetContentGenerated } from './content.gb';
export function buildDotNetContent(jsObject: any): any {
    return buildDotNetContentGenerated(jsObject);
}

export async function buildJsContent(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsContentGenerated } = await import('./content.gb');
    return await buildJsContentGenerated(dotNetObject, layerId, viewId);
}
