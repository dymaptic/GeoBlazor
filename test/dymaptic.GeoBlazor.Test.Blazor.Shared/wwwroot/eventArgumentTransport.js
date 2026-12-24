// Sends the two event-argument shapes a Server event produces, through the library's own helper, so this test
// covers the code an event actually runs rather than a hand-built copy of it.

export async function sendEventArguments(dotNetRef, textThreshold) {
    // Root-relative through the document base: a bare './' resolves against this module's own URL, which
    // produced a doubled _content path and a 404.
    const coreUrl = new URL('_content/dymaptic.GeoBlazor/js/geoBlazor.js', document.baseURI).href;
    const core = await import(coreUrl);

    const text = '{"name":"text-arm","count":3}';
    await dotNetRef.invokeMethodAsync('OnJsEventArgument', core.buildSerializedEventArgument(text, textThreshold));

    const large = JSON.stringify({name: 'stream-arm', padding: 'x'.repeat(40 * 1024)});
    await dotNetRef.invokeMethodAsync('OnJsEventArgument', core.buildSerializedEventArgument(large, textThreshold));
}
