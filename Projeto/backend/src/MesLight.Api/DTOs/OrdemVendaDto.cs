namespace MesLight.Api.DTOs;

public class OrdemVendaDto
{
    public int Id { get; set; }
    public string Numero { get; set; } = string.Empty;
    public int IdProduto { get; set; }
    public string? ProdutoDescricao { get; set; }
    public decimal QuantidadeKg { get; set; }
    public string ClienteNome { get; set; } = string.Empty;
    public string? ClienteCnpj { get; set; }
    public string? ClienteRef { get; set; }
    public DateOnly DataEmissao { get; set; }
    public DateOnly DataEntrega { get; set; }
    public string Status { get; set; } = "ABERTA";
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
    public DateTime CriadoEm { get; set; }
}

public class OrdemVendaCreateDto
{
    public string Numero { get; set; } = string.Empty;
    public int IdProduto { get; set; }
    public decimal QuantidadeKg { get; set; }
    public string ClienteNome { get; set; } = string.Empty;
    public string? ClienteCnpj { get; set; }
    public string? ClienteRef { get; set; }
    public DateOnly DataEmissao { get; set; }
    public DateOnly DataEntrega { get; set; }
    public string Status { get; set; } = "ABERTA";
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
}

public class OrdemVendaUpdateDto
{
    public string Numero { get; set; } = string.Empty;
    public int IdProduto { get; set; }
    public decimal QuantidadeKg { get; set; }
    public string ClienteNome { get; set; } = string.Empty;
    public string? ClienteCnpj { get; set; }
    public string? ClienteRef { get; set; }
    public DateOnly DataEmissao { get; set; }
    public DateOnly DataEntrega { get; set; }
    public string Status { get; set; } = "ABERTA";
    public string? Observacoes { get; set; }
}
