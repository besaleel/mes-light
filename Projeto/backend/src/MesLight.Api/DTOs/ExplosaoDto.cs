namespace MesLight.Api.DTOs;

public class ExplosaoRequestDto
{
    public int IdOv { get; set; }
    public string Modo { get; set; } = "SIMPLES"; // SIMPLES | CAMPAIGN
    public int? CriadoPor { get; set; }
}

public class ExplosaoPreviewDto
{
    public string Modo { get; set; } = string.Empty;
    public int IdProduto { get; set; }
    public string ProdutoDescricao { get; set; } = string.Empty;
    public string FamiliaLiga { get; set; } = string.Empty;
    public decimal QtdeTotalKg { get; set; }
    public DateOnly DataEntregaOp { get; set; }
    public List<ExplosaoLoteDto> Lotes { get; set; } = new();
    public List<ExplosaoOvDto> OvsCampaign { get; set; } = new();
    public List<string> Checklist { get; set; } = new();
    public List<string> Alertas { get; set; } = new();
    public decimal ResiduoKg { get; set; }
    public string PoliticaResiduo { get; set; } = string.Empty;
}

public class ExplosaoLoteDto
{
    public int Sequencia { get; set; }
    public decimal QuantidadeKg { get; set; }
    public string Observacao { get; set; } = string.Empty;
}

public class ExplosaoOvDto
{
    public int IdOv { get; set; }
    public string Numero { get; set; } = string.Empty;
    public decimal QuantidadeKg { get; set; }
    public DateOnly DataEntrega { get; set; }
}

public class ExplosaoResultDto
{
    public List<ExplosaoOpGeradaDto> OpsGeradas { get; set; } = new();
    public List<string> Alertas { get; set; } = new();
    public int TotalOvs { get; set; }
}

public class ExplosaoOpGeradaDto
{
    public int Id { get; set; }
    public string Numero { get; set; } = string.Empty;
    public decimal QuantidadeKg { get; set; }
    public string Status { get; set; } = string.Empty;
}
