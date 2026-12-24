namespace dymaptic.GeoBlazor.Model;

// NOTE: The FilterFunction delegate is now generated in dymaptic.GeoBlazor.Functions
// (like all other callback delegates). The previously hand-written duplicate here was removed
// to resolve a CS0104 ambiguity. Only the FilterFunctionFilterName parameter record remains.

/// <summary>
///    The parameter object passed to a <see cref="FilterFunction"/>, containing the name of the
///    template item being evaluated while filtering template items within the widget.
/// </summary>
[CodeGenerationIgnore]
public partial record FilterFunctionFilterName;