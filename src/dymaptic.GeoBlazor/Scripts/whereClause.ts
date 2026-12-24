// override generated code in this file
import WhereClauseGenerated from './whereClause.gb';
import type WhereClause from '@arcgis/core/core/sql/WhereClause';

export default class WhereClauseWrapper extends WhereClauseGenerated {

    constructor(component: WhereClause) {
        super(component);
    }

}

export async function buildDotNetWhereClause(
    jsObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildDotNetWhereClauseGenerated } = await import('./whereClause.gb');
    return await buildDotNetWhereClauseGenerated(jsObject, layerId, viewId);
}

export async function buildJsWhereClause(
    dotNetObject: any,
    layerId: string | null,
    viewId: string | null): Promise<any> {
    const { buildJsWhereClauseGenerated } = await import('./whereClause.gb');
    return await buildJsWhereClauseGenerated(dotNetObject, layerId, viewId);
}
