import { buildDotNetDynamicDataSourceGenerated } from './dynamicDataSource.gb';
export function buildDotNetDynamicDataSource(jsObject: any): any {
    return buildDotNetDynamicDataSourceGenerated(jsObject);
}

export async function buildJsDynamicDataSource(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsDynamicDataSourceGenerated } = await import('./dynamicDataSource.gb');
    return await buildJsDynamicDataSourceGenerated(dotNetObject, viewId);
}
