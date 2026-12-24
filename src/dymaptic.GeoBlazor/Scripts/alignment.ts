import { buildDotNetAlignmentGenerated } from './alignment.gb';

export function buildDotNetAlignment(jsObject: any): any {
    return buildDotNetAlignmentGenerated(jsObject);
}

export async function buildJsAlignment(dotNetObject: any): Promise<any> {
    const { buildJsAlignmentGenerated } = await import('./alignment.gb');
    return await buildJsAlignmentGenerated(dotNetObject);
}
