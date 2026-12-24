import { buildJsSQLSourceLocationGenerated } from './sQLSourceLocation.gb';
import { buildDotNetSQLSourceLocationGenerated } from './sQLSourceLocation.gb';

export function buildDotNetSQLSourceLocation(jsObject: any): any {
    return buildDotNetSQLSourceLocationGenerated(jsObject);
}

export function buildJsSQLSourceLocation(dotNetObject: any): any {
    return buildJsSQLSourceLocationGenerated(dotNetObject);
}
