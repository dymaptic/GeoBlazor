import { buildDotNetConfigGenerated } from './config.gb';
export function buildDotNetConfig(jsObject: any): any {
    return buildDotNetConfigGenerated(jsObject);
}

export async function buildJsConfig(dotNetObject: any, layerId: string | null, viewId: string | null): Promise<any> {
    const { buildJsConfigGenerated } = await import('./config.gb');
    return await buildJsConfigGenerated(dotNetObject, layerId, viewId);
}
