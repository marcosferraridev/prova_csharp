using API.Data;
using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(Options =>
{
    Options.AddPolicy("AcessoTotal", policy =>
    {
        policy.AllowAnyOrigin()
               .AllowAnyMethod()
               .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors("AcessoTotal");

app.MapGet("/", () => "Teste da API de Revisão");

app.MapGet("/api/livros/listar", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Livros.ToList());
});

app.MapGet("/api/livros/buscar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    Livro? livro = ctx.Livros.Find(id);
    if (livro == null)
    {
        return Results.NotFound("Livro não encontrado");
    }
    return Results.Ok(livro);
});

app.MapPost("/api/livros/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Livro livro) =>
{
    ctx.Livros.Add(livro);
    ctx.SaveChanges();
    return Results.Created("", livro);
});

app.MapDelete("/api/livros/excluir/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    Livro? livro = ctx.Livros.Find(id);
    if (livro == null)
    {
        return Results.NotFound("Livro não encontrado");
    }
    ctx.Livros.Remove(livro);
    ctx.SaveChanges();
    return Results.Ok(livro);
});

app.MapPut("/api/livros/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id, [FromBody] Livro livroAtualizado) =>
{
    Livro? livro = ctx.Livros.Find(id);
    if (livro == null)
    {
        return Results.NotFound("Livro não encontrado");
    }

    livro.Nome = livroAtualizado.Nome;
    livro.Autor = livroAtualizado.Autor;

    ctx.Livros.Update(livro);
    ctx.SaveChanges();
    return Results.Ok(livro);
});

app.Run();
