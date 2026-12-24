namespace dymaptic.GeoBlazor.Model;

/// <summary>
///     A typed response wrapper returned by <see cref="ArcGISRest" />'s request methods.
/// </summary>
/// <typeparam name="T">
///     The type of the deserialized response data.
/// </typeparam>
/// <remarks>
///     Hand-written. It shares a name with the non-generic
///     <see cref="RequestResponse" />, which is legal because the two differ in arity.
/// </remarks>
[CodeGenerationIgnore]
public partial record RequestResponse<T>(T Data);
