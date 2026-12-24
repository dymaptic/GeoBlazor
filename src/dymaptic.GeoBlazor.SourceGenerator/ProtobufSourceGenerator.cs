using dymaptic.GeoBlazor.SourceGenerator.Shared;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using System.Collections.Immutable;


namespace dymaptic.GeoBlazor.SourceGenerator;

/// <summary>
///     Source generator for protobuf serialization records.
///     This generator scans for types marked with ProtoContract or ProtobufSerializable attributes
///     and generates serialization infrastructure.
/// </summary>
[Generator]
public class ProtobufSourceGenerator : IIncrementalGenerator
{
    /// <inheritdoc />
    public void Initialize(IncrementalGeneratorInitializationContext context)
    {
        // Finds all class, struct, and record declarations marked with protobuf attributes.
        IncrementalValueProvider<ImmutableArray<BaseTypeDeclarationSyntax>> typeProvider =
            context.SyntaxProvider.CreateSyntaxProvider(static (syntaxNode, _) =>
                        syntaxNode is ClassDeclarationSyntax or StructDeclarationSyntax or RecordDeclarationSyntax
                        && (((BaseTypeDeclarationSyntax)syntaxNode).AttributeLists.SelectMany(a => a.Attributes)
                            .Any(a => a.Name.ToString() is PROTO_CONTRACT_ATTRIBUTE or PROTO_SERIALIZABLE_ATTRIBUTE)
                            || syntaxNode.ChildNodes()
                                .OfType<MethodDeclarationSyntax>()
                                .Any(m => m.AttributeLists
                                    .SelectMany(a => a.Attributes)
                                    .Any(attr => attr.Name.ToString() == SERIALIZED_METHOD_ATTRIBUTE_NAME))),
                    static (context, _) => (BaseTypeDeclarationSyntax)context.Node)
                .Collect();

        // Finds all enum declarations. A message field typed as an enum needs that enum declared in the schema,
        // because protobufjs refuses to build a decoder for a message whose field type it cannot resolve.
        IncrementalValueProvider<ImmutableArray<EnumDeclarationSyntax>> enumProvider =
            context.SyntaxProvider.CreateSyntaxProvider(static (syntaxNode, _) => syntaxNode is EnumDeclarationSyntax,
                    static (context, _) => (EnumDeclarationSyntax)context.Node)
                .Collect();

        // Reads the MSBuild properties to get the project directory.
        IncrementalValueProvider<Dictionary<string, string>> optionsProvider =
            context.AnalyzerConfigOptionsProvider.Select((configProvider, _) =>
            {
                Dictionary<string, string> options = [];

                if (configProvider.GlobalOptions.TryGetValue("build_property.GeoBlazorProjectPath",
                    out var projectDirectory))
                {
                    options["GeoBlazorProjectPath"] = projectDirectory;
                }

                if (configProvider.GlobalOptions.TryGetValue("build_property.ShowScriptDialogs",
                    out var showDialog))
                {
                    options["ShowScriptDialogs"] = showDialog;
                }

                return options;
            });

        IncrementalValueProvider<(ImmutableArray<BaseTypeDeclarationSyntax> Types,
            ImmutableArray<EnumDeclarationSyntax> Enums)> protobufSyntax = typeProvider.Combine(enumProvider);

        IncrementalValueProvider<(ImmutableArray<BaseTypeDeclarationSyntax> Types,
            ImmutableArray<EnumDeclarationSyntax> Enums, Dictionary<string, string> Options)> combined =
            protobufSyntax.Combine(optionsProvider)
                .Select(static (pair, _) => (pair.Left.Types, pair.Left.Enums, pair.Right));

        context.RegisterSourceOutput(combined, FilesChanged);
    }

    private void FilesChanged(SourceProductionContext context,
        (ImmutableArray<BaseTypeDeclarationSyntax> Types, ImmutableArray<EnumDeclarationSyntax> Enums,
            Dictionary<string, string> Options) pipeline)
    {
        pipeline.Options.TryGetValue("GeoBlazorProjectPath", out _corePath);
        pipeline.Options.TryGetValue("ShowScriptDialogs", out var showDialogString);

        bool showDialog = showDialogString is not null
            && bool.TryParse(showDialogString, out bool showDialogBool)
            && showDialogBool;

        // Generate a unique session ID for this build session
        string sessionId = $"{nameof(ProtobufSourceGenerator)}_{Guid.NewGuid():N}";

        if (pipeline.Types.Length > 0)
        {
            try
            {
                ProcessHelper.Log(nameof(ProtobufSourceGenerator),
                    $"Source Generation triggered with {pipeline.Types.Length} protobuf types found.",
                    DiagnosticSeverity.Info,
                    context, showDialog, sessionId);

                var protoDefinitions = ProtobufDefinitionsGenerator
                    .UpdateProtobufDefinitions(context, pipeline.Types, pipeline.Enums, _corePath!, showDialog,
                        sessionId);

                context.CancellationToken.ThrowIfCancellationRequested();

                SerializationGenerator.GenerateSerializationDataClass(context,
                    pipeline.Types, protoDefinitions, showDialog, sessionId);

                context.CancellationToken.ThrowIfCancellationRequested();

                if (showDialog)
                {
                    ProcessHelper.CloseDialog(sessionId);
                }
            }
            catch (Exception ex)
            {
                ProcessHelper.Log(nameof(ProtobufSourceGenerator),
                    $"Error generating serialization data class: {ex.Message}\n{ex.StackTrace}",
                    DiagnosticSeverity.Error,
                    context, showDialog, sessionId);

                if (showDialog)
                {
                    ProcessHelper.CloseDialog(sessionId);
                }
            }
        }
    }

    private static string? _corePath;
    private const string PROTO_CONTRACT_ATTRIBUTE = "ProtoContract";
    private const string PROTO_SERIALIZABLE_ATTRIBUTE = "ProtobufSerializable";
    private const string SERIALIZED_METHOD_ATTRIBUTE_NAME = "SerializedMethod";
}