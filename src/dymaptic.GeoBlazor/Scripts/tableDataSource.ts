import { buildJsTableDataSourceGenerated } from './tableDataSource.gb';
import { buildDotNetTableDataSourceGenerated } from './tableDataSource.gb';

export function buildJsTableDataSource(dotNetObject: any): any {
    const jsSource = buildJsTableDataSourceGenerated(dotNetObject);
    jsSource.type = 'table';
    return jsSource;
}     

export function buildDotNetTableDataSource(jsObject: any): any {
    return buildDotNetTableDataSourceGenerated(jsObject);
}
