# Revisão – CRUD de Livros (API .NET + Front React)

Passo a passo para montar um CRUD completo com **API em .NET (SQLite + Entity Framework)** e **front em React com TypeScript**.

## Estrutura final do projeto

```
Revisao/
├── API/
│   ├── Models/        # Livro.cs
│   ├── Data/          # AppDataContext.cs
│   ├── Tests/         # API.http
│   └── Program.cs
└── front/
    └── src/
        ├── models/        # Livro.ts
        └── components/
            └── livro/     # ListarLivros.tsx, CadastrarLivro.tsx, ...
```

---

## 1. Criar a solução .NET

```bash
dotnet new sln -o Nome
cd Nome
dotnet new web -n NomeAPI
dotnet sln add NomeAPI
```

Executar para testar:

```bash
dotnet run --project NomeAPI
```

---

## 2. Model

1. Criar a pasta `Models`.
2. Criar a classe `Livro` com seus atributos.

```csharp
public class Livro
{
    public int Id { get; set; }
    public string Nome { get; set; } = string.Empty;
    public string Autor { get; set; } = string.Empty;
    public DateTime CriadoEm { get; set; } = DateTime.Now;
}
```

---

## 3. Banco de dados

1. Criar a pasta `Data`.
2. Criar a classe `AppDataContext`, herdando de `DbContext`.
3. Instalar as bibliotecas:

```bash
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 8.0.34
dotnet add package Microsoft.EntityFrameworkCore.Design --version 8.0.34
```

4. No contexto:
   - Criar a propriedade `DbSet` com a classe criada no model.
   - Fazer o `override` do `OnConfiguring` com `optionsBuilder.UseSqlite("Data Source=nomebanco.db")`.

```csharp
public class AppDataContext : DbContext
{
    public DbSet<Livro> Livros { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlite("Data Source=nomebanco.db");
    }
}
```

5. Rodar `dotnet build` para conferir se compila sem erros.
6. Gerar a migração:

```bash
dotnet ef migrations add InitialCreate
```

7. Atualizar o banco:

```bash
dotnet ef database update
```

> **Atenção:** sempre que mudar algum model, pode ser necessário gerar uma nova migration e atualizar o banco de novo.

---

## 4. Program.cs

1. Adicionar o serviço do banco de dados:

```csharp
builder.Services.AddDbContext<AppDataContext>();
```

2. Adicionar o `AddCors` (evita erros de CORS no front). O nome da política no `AddCors` e no `UseCors` precisa ser **igual**, e o `UseCors` vem **antes** das rotas:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("AcessoTotal", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

app.UseCors("AcessoTotal");
```

3. Criar as requisições:

| Método | Rota | Função |
|---|---|---|
| `GET` | `/api/livros/listar` | Listar livros |
| `GET` | `/api/livros/buscar/{id}` | Buscar por id |
| `POST` | `/api/livros/cadastrar` | Cadastrar |
| `DELETE` | `/api/livros/excluir/{id}` | Excluir |
| `PUT` | `/api/livros/alterar/{id}` | Alterar |

---

## 5. Testes da API

1. Criar a pasta `Tests`.
2. Criar o arquivo `API.http` com os testes das requisições.

---

## 6. Front (React + TypeScript)

### Criar o projeto

Na pasta raiz (`Revisao`, nesse caso):

```bash
npx create-react-app front --template typescript
cd front
code .
npm start
```

### Limpeza inicial

- Em `public`, deixar só o `index.html`.
- Em `src`, deletar: `App`, `test`, `index.css`, `logo.svg`, `reportWebVitals` e `setupTests`.
- No `index.html`, apagar o conteúdo do `head` até o `title` para enxugar o código.

### Estruturação

1. Criar as pastas `components` e `models` dentro de `src`.
2. Em `models`, recriar a classe (interface) com `export`. Ela deve **espelhar o model do C#**, com a primeira letra minúscula:

```ts
export interface Livro {
  id?: number;
  nome: string;
  autor: string;
  criadoEm?: string;
}
```

3. Em `components`, criar a pasta do recurso (ex.: `livro`) e dentro dela os componentes `.tsx`:
   - `ListarLivros.tsx`
   - `CadastrarLivro.tsx`
   - ...

### Bibliotecas

Dentro da pasta `front`:

```bash
npm install react-router-dom @types/react-router-dom axios @types/axios
```

Deixar a aplicação rodando (`npm start`).

### Navegação

Fazer o import de `BrowserRouter` e `Routes` (e `Route`) para configurar a navegação.

### Requisições com axios

- **Listar:** fazer a requisição com axios dentro de um `useEffect` no `ListarLivros`.
- **Cadastrar:** fazer a requisição com axios no componente de cadastro (`useEffect`/`onSubmit`).
- **Deletar:** fica na própria lista, em um botão em cada linha.
- **Alterar:** será em outro componente. Basta criar outra rota e usar um `Link` em vez do botão na lista.

---

## Erros comuns

- **`npx` não reconhecido:** o Node.js não está instalado ou não está no PATH. Instalar a versão LTS e reabrir o terminal.
- **`ERR_CONNECTION_REFUSED`:** a API não está rodando. Subir com `dotnet run` e conferir a porta no output.
- **CORS error:** conferir se o nome da política é igual no `AddCors` e no `UseCors`, e se o `UseCors` está **antes** das rotas.
- **`no such column` na API:** o model mudou e o banco não. Rodar `dotnet ef migrations add` e `dotnet ef database update`.
- **Campos vazios na tabela do front:** a interface do TypeScript não bate com o JSON da API. Conferir os nomes em `http://localhost:5073/api/livros/listar`.
- **Erro de maiúscula/minúscula em import:** o nome do arquivo no import (`Livro` x `livro`) precisa ser idêntico em todos os arquivos.
