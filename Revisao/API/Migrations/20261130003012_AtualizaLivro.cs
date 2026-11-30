using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace API.Migrations
{
    /// <inheritdoc />
    public partial class AtualizaLivro : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Titulo",
                table: "Livros",
                newName: "Nome");

            migrationBuilder.RenameColumn(
                name: "DataPublicacao",
                table: "Livros",
                newName: "CriadoEm");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Nome",
                table: "Livros",
                newName: "Titulo");

            migrationBuilder.RenameColumn(
                name: "CriadoEm",
                table: "Livros",
                newName: "DataPublicacao");
        }
    }
}
