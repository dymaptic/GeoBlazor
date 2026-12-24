using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.Diagnostics;
using Microsoft.CodeAnalysis.Operations;
using System.Collections.Immutable;
using System.Linq;

namespace dymaptic.GeoBlazor.Analyzers;

/// <summary>
///     Warns when application code assigns a value to a property marked with
///     <c>[ArcGISReadOnly]</c>. Such properties are read-only in the ArcGIS Maps SDK for JavaScript and
///     are declared with an <c>init</c> setter only so JSON deserialization can populate them from
///     JavaScript; a value assigned by user code (object initializer or <c>with</c> expression) is never
///     sent to JavaScript and will not be honored.
/// </summary>
[DiagnosticAnalyzer(LanguageNames.CSharp)]
internal class ReadOnlyPropertyAssignmentAnalyzer : DiagnosticAnalyzer
{
    public const string DiagnosticId = "GeoBlazor_ROP";

    private const string AttributeFullName = "dymaptic.GeoBlazor.Attributes.ArcGISReadOnlyAttribute";

    private static readonly DiagnosticDescriptor rule = new(
        DiagnosticId,
        "Assignment to a read-only ArcGIS property is not honored",
        "Property '{0}' is read-only in the ArcGIS Maps SDK for JavaScript and is populated at runtime; the assigned value will not be honored",
        "Usage",
        DiagnosticSeverity.Warning,
        isEnabledByDefault: true,
        description:
        "Properties marked with [ArcGISReadOnly] are read-only in the ArcGIS Maps SDK for JavaScript. They expose an init setter only so JSON deserialization can populate them from JavaScript; a value assigned in an object initializer or with expression is never sent to JavaScript and will not be honored. Remove the assignment.");

    public override ImmutableArray<DiagnosticDescriptor> SupportedDiagnostics => ImmutableArray.Create(rule);

    public override void Initialize(AnalysisContext context)
    {
        context.ConfigureGeneratedCodeAnalysis(GeneratedCodeAnalysisFlags.None);
        context.EnableConcurrentExecution();
        context.RegisterOperationAction(AnalyzeAssignment, OperationKind.SimpleAssignment);
    }

    private static void AnalyzeAssignment(OperationAnalysisContext context)
    {
        var assignment = (ISimpleAssignmentOperation)context.Operation;

        if (assignment.Target is not IPropertyReferenceOperation propertyReference)
            return;

        bool isArcGISReadOnly = propertyReference.Property.GetAttributes()
            .Any(a => a.AttributeClass?.ToDisplayString() == AttributeFullName);

        if (!isArcGISReadOnly)
            return;

        context.ReportDiagnostic(Diagnostic.Create(
            rule,
            assignment.Syntax.GetLocation(),
            propertyReference.Property.Name));
    }
}