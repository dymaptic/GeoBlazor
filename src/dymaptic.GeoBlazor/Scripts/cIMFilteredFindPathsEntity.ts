import { buildDotNetCIMFilteredFindPathsEntityGenerated } from './cIMFilteredFindPathsEntity.gb';
import { buildJsCIMFilteredFindPathsEntityGenerated } from './cIMFilteredFindPathsEntity.gb';

export function buildDotNetCIMFilteredFindPathsEntity(jsObject: any): any {
    return buildDotNetCIMFilteredFindPathsEntityGenerated(jsObject);
}

export function buildJsCIMFilteredFindPathsEntity(dotNetObject: any): any {
    return buildJsCIMFilteredFindPathsEntityGenerated(dotNetObject);
}
