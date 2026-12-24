import { buildDotNetJoinTableDataSourcePropertiesGenerated } from './joinTableDataSourceProperties.gb';

export function buildDotNetJoinTableDataSourceProperties(jsObject: any): any {
    return buildDotNetJoinTableDataSourcePropertiesGenerated(jsObject);
}

export async function buildJsJoinTableDataSourceProperties(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsJoinTableDataSourcePropertiesGenerated } = await import('./joinTableDataSourceProperties.gb');
    return await buildJsJoinTableDataSourcePropertiesGenerated(dotNetObject, viewId);
}
