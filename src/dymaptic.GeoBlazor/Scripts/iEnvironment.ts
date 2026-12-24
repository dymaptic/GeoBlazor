import { buildDotNetIEnvironmentGenerated } from './iEnvironment.gb';
export function buildDotNetIEnvironment(jsObject: any): any {
    return buildDotNetIEnvironmentGenerated(jsObject);
}

export async function buildJsIEnvironment(dotNetObject: any): Promise<any> {
    const { buildJsIEnvironmentGenerated } = await import('./iEnvironment.gb');
    return await buildJsIEnvironmentGenerated(dotNetObject);
}
