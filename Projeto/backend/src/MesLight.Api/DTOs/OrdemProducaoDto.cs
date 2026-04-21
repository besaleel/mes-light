namespace MesLight.Api.DTOs;

public class OrdemProducaoDto
{
    public int Id { get; set; }
    public string Numero { get; set; } = string.Empty;
    public int? IdOrdemVenda { get; set; }
    public string? OrdemVendaNumero { get; set; }
    public int IdProduto { get; set; }
    public string? ProdutoDescricao { get; set; }
    public int IdRoteiro { get; set; }
    public string? RoteiroDescricao { get; set; }
    public int? IdListaMat { get; set; }
    public decimal Quantidade { get; set; }
    public DateOnly DataPrevista { get; set; }
    public DateTime? DataInicio { get; set; }
    public DateTime? DataFim { get; set; }
    public string Status { get; set; } = "PLANEJADA";
    public short? Prioridade { get; set; }
    public bool IsCampaign { get; set; }
    public int? CampaignId { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
    public DateTime CriadoEm { get; set; }
}

public class OrdemProducaoCreateDto
{
    public string Numero { get; set; } = string.Empty;
    public int? IdOrdemVenda { get; set; }
    public int IdProduto { get; set; }
    public int IdRoteiro { get; set; }
    public int? IdListaMat { get; set; }
    public decimal Quantidade { get; set; }
    public DateOnly DataPrevista { get; set; }
    public string Status { get; set; } = "PLANEJADA";
    public short? Prioridade { get; set; } = 5;
    public bool IsCampaign { get; set; }
    public int? CampaignId { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
}

public class OrdemProducaoUpdateDto
{
    public string Numero { get; set; } = string.Empty;
    public int? IdOrdemVenda { get; set; }
    public int IdProduto { get; set; }
    public int IdRoteiro { get; set; }
    public int? IdListaMat { get; set; }
    public decimal Quantidade { get; set; }
    public DateOnly DataPrevista { get; set; }
    public DateTime? DataInicio { get; set; }
    public DateTime? DataFim { get; set; }
    public string Status { get; set; } = "PLANEJADA";
    public short? Prioridade { get; set; }
    public bool IsCampaign { get; set; }
    public int? CampaignId { get; set; }
    public string? Observacoes { get; set; }
}
