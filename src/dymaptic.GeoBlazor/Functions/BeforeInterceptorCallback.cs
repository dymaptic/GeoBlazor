namespace dymaptic.GeoBlazor.Functions;

/// <summary>
///     <a target="_blank" href="https://geoblazor.com/docs/api/dymaptic.geoblazor.functions.beforeinterceptorcallback">GeoBlazor Docs</a>
///     Makes changes to the request URL or options before the request is sent.
///     A returned value will be used as the response data, which would prevent the request from being sent.
///     <para>If <c>null</c> or <c>undefined</c> is returned, the request is sent with whatever changes were made to the parameters.
///     If an Error is returned, the request is rejected with an <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/core/Error/">esriError</a>.
///     If any other type is returned, the request is resolved with the returned value as the <a target="_blank" href="https://developers.arcgis.com/javascript/latest/references/core/request/types/#RequestResponse">response data</a> (request will not be sent).</para>
///     <para>params.requestOptions.query.maxAllowableOffset = 0;
///     }
///     }
///     });</para>
///     <para>example</para>
/// </summary>
/// <param name="requestOptions">
///     The options specified by the user in the data request. See <see cref="dymaptic.GeoBlazor.Options.RequestOptions">RequestOptions</see> for available properties.
/// </param>
/// <param name="url">
///     The request URL.
/// </param>
public delegate Task<string> BeforeInterceptorCallback(RequestOptions requestOptions,
    string url);

