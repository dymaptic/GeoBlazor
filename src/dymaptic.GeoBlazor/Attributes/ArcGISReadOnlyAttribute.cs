namespace dymaptic.GeoBlazor.Attributes;

/// <summary>
///     Marks a property that is read-only in the ArcGIS Maps SDK for JavaScript. The property is declared
///     with an <c>init</c> setter only so it can be populated during JSON deserialization from JavaScript;
///     a value assigned in application code (e.g. in an object initializer or <c>with</c> expression) is
///     never sent to JavaScript and will not be honored.
/// </summary>
[AttributeUsage(AttributeTargets.Property)]
public class ArcGISReadOnlyAttribute : Attribute;