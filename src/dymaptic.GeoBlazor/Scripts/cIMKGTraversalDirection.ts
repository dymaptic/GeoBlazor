import { buildDotNetCIMKGTraversalDirectionGenerated } from './cIMKGTraversalDirection.gb';
import { buildJsCIMKGTraversalDirectionGenerated } from './cIMKGTraversalDirection.gb';

export function buildDotNetCIMKGTraversalDirection(jsObject: any): any {
    return buildDotNetCIMKGTraversalDirectionGenerated(jsObject);
}

export function buildJsCIMKGTraversalDirection(dotNetObject: any): any {
    return buildJsCIMKGTraversalDirectionGenerated(dotNetObject);
}
