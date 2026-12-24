global using dymaptic.GeoBlazor.Attributes;
global using dymaptic.GeoBlazor.Components;
global using dymaptic.GeoBlazor.Components.Geometries;
global using dymaptic.GeoBlazor.Components.Layers;
global using dymaptic.GeoBlazor.Components.Logic;
global using dymaptic.GeoBlazor.Components.Operators;
global using dymaptic.GeoBlazor.Components.Popups;
global using dymaptic.GeoBlazor.Components.Renderers;
global using dymaptic.GeoBlazor.Components.Symbols;
global using dymaptic.GeoBlazor.Components.Views;
global using dymaptic.GeoBlazor.Components.Widgets;
global using dymaptic.GeoBlazor.Enums;
global using dymaptic.GeoBlazor.Events;
global using dymaptic.GeoBlazor.Exceptions;
global using dymaptic.GeoBlazor.Extensions;
global using dymaptic.GeoBlazor.Functions;
global using dymaptic.GeoBlazor.Interfaces;
global using dymaptic.GeoBlazor.Model;
global using dymaptic.GeoBlazor.Options;
global using dymaptic.GeoBlazor.Results;
global using dymaptic.GeoBlazor.Serialization;
global using dymaptic.GeoBlazor.Settings;
global using Microsoft.AspNetCore.Components;
global using Microsoft.AspNetCore.Components.Web;
global using Microsoft.Extensions.Configuration;
global using Microsoft.Extensions.DependencyInjection;
global using Microsoft.JSInterop;
global using ProtoBuf;
global using System;
global using System.Collections;
global using System.Collections.Concurrent;
global using System.Collections.Generic;
global using System.ComponentModel;
global using System.Diagnostics;
global using System.Diagnostics.CodeAnalysis;
global using System.Globalization;
global using System.Linq;
global using System.Linq.Expressions;
global using System.Numerics;
global using System.Reflection;
global using System.Runtime.Serialization;
global using System.Security.Cryptography;
global using System.Text;
global using System.Text.Json;
global using System.Text.Json.Serialization;
global using System.Text.RegularExpressions;
global using System.Threading;
global using System.Threading.Tasks;
global using AlignmentValue = dymaptic.GeoBlazor.Functions.AlignmentValue;
global using FieldInfo = dymaptic.GeoBlazor.Model.FieldInfo;
// Disambiguates against Microsoft.AspNetCore.Components.ParameterValue for generated files that sit outside the Model namespace.
// The target is Core.Model: the type moved there, and both namespaces are globally imported, so an
// unaliased use is CS0104 against the ASP.NET Core type of the same name.
global using ParameterValue = dymaptic.GeoBlazor.Model.ParameterValue;
global using PopupDockPosition = dymaptic.GeoBlazor.Enums.PopupDockPosition;
// ArcGIS has its own Vector, and System.Numerics is imported globally for BigInteger, so the bare name is
// CS0104 without this alias.
global using Vector = dymaptic.GeoBlazor.Model.Vector;
// Disambiguate names that collide across the globally imported Core namespaces, or with an ASP.NET
// namespace. Without these, generated code referencing the bare name is CS0104.
global using RenderMode = dymaptic.GeoBlazor.Enums.RenderMode;