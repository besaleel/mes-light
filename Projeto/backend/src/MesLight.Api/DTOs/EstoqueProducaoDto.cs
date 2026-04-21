namespace MesLight.Api.DTOs;

public class EstoqueProducaoDto
{
    public int Id { get; set; }
    public int IdProduto { get; set; }
    public string? ProdutoDescricao { get; set; }
    public int? IdOp { get; set; }
    public string? OpNumero { get; set; }
    public string? Lote { get; set; }
    public decimal Quantidade { get; set; }
    public string TipoMovimento { get; set; } = string.Empty;
    public DateTime DataMovimento { get; set; }
    public string? ReferenciaOv { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
}

public class EstoqueProducaoCreateDto
{
    public int IdProduto { get; set; }
    public int? IdOp { get; set; }
    public string? Lote { get; set; }
    public decimal Quantidade { get; set; }
    public string TipoMovimento { get; set; } = string.Empty;
    public DateTime? DataMovimento { get; set; }
    public string? ReferenciaOv { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
}

public class EstoqueProducaoUpdateDto
{
    public int IdProduto { get; set; }
    public int? IdOp { get; set; }
    public string? Lote { get; set; }
    public decimal Quantidade { get; set; }
    public string TipoMovimento { get; set; } = string.Empty;
    public DateTime? DataMovimento { get; set; }
    public string? ReferenciaOv { get; set; }
    public string? Observacoes { get; set; }
}
