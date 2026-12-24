export function invokeWithReceiver<TResult>(receiver: unknown,
    methodName: string, parameters: unknown[]): TResult {
    const method = (receiver as Record<string, (...args: unknown[]) => TResult>)[methodName];
    return Reflect.apply(method, receiver, parameters);
}
