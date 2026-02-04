using Microsoft.Data.SqlClient;
using System.Data;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();
app.UseCors();

string connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

app.MapGet("/", () => "Backend OK");

app.MapGet("/clientes-montos", () =>
{
    var lista = new List<object>();

    using var conn = new SqlConnection(connectionString);
    using var cmd = new SqlCommand("sp_MontosPedidosClientes", conn);
    cmd.CommandType = CommandType.StoredProcedure;

    conn.Open();
    using var reader = cmd.ExecuteReader();

    while (reader.Read())
    {
        lista.Add(new
        {
            IdCliente = Convert.ToInt32(reader["IdCliente"]),
            NombreCompleto = reader["NombreCompleto"].ToString(),
            MontoTotal = Convert.ToDecimal(reader["MontoTotal"])
        });
    }

    return Results.Ok(lista);
});

app.Run();
