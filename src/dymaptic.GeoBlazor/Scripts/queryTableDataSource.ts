import { buildJsQueryTableDataSourceGenerated } from './queryTableDataSource.gb';
import { buildDotNetQueryTableDataSourceGenerated } from './queryTableDataSource.gb';

export function buildJsQueryTableDataSource(dotNetObject: any): any {
    const jsSource = buildJsQueryTableDataSourceGenerated(dotNetObject);
    jsSource.type = 'query-table';
    return jsSource;
}

export function buildDotNetQueryTableDataSource(jsObject: any): any {
    return buildDotNetQueryTableDataSourceGenerated(jsObject);
}
