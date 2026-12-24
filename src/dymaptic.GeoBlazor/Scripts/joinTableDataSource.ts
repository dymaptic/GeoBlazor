import { buildDotNetJoinTableDataSourceGenerated } from './joinTableDataSource.gb';

export async function buildJsJoinTableDataSource(dotNetObject: any, viewId: string | null): Promise<any> {
    const { buildJsJoinTableDataSourceGenerated } = await import('./joinTableDataSource.gb');
    const jsSource = await buildJsJoinTableDataSourceGenerated(dotNetObject, viewId);
    jsSource.type = 'join-table';
    return jsSource;
}     

export function buildDotNetJoinTableDataSource(jsObject: any): any {
    return buildDotNetJoinTableDataSourceGenerated(jsObject);
}
