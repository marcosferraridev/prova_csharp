
using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

var app = builder.Build();

app.MapGet("/", () => "Marcos Ferrari");

// ENDPOINTS DE CHAMADO

// GET: Listar todos os chamados
app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }

    return Results.NotFound("Nenhum chamado encontrado");
});

// POST: Cadastrar chamado
app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();

    return Results.Created("", chamado);
});

// PATCH: Alterar status do chamado
// PUT/PATCH: http://localhost:5000/api/chamado/alterar/{id}
app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id, [FromBody] Chamado chamadoAtualizado) =>
{
    Chamado? chamado = ctx.Chamados.Find(id);

    if (chamado == null)
    {
        return Results.NotFound("Chamado não encontrado");
    }

    chamado.Status = chamadoAtualizado.Status;

    ctx.Chamados.Update(chamado);
    ctx.SaveChanges();

    return Results.Ok(chamado);
});

// GET: Listar chamados não resolvidos
app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados.Where(chamado => chamado.Status == "Aberto" || chamado.Status == "Em atendimento").ToList();
    return Results.Ok(chamados);
});

// GET: Listar chamados resolvidos
app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados.Where(chamado => chamado.Status == "Resolvido").ToList();
    return Results.Ok(chamados);
});

app.Run();
