namespace MesLight.Api.DTOs;

public class ProdutoDto
{
    public int Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string? DescricaoCurta { get; set; }
    public short IdTipoProduto { get; set; }
    public string? TipoProdutoDescricao { get; set; }
    public short IdFamiliaLiga { get; set; }
    public string? FamiliaLigaDescricao { get; set; }
    public short IdUnidade { get; set; }
    public string? UnidadeSigla { get; set; }
    public decimal LoteMinimoKg { get; set; }
    public decimal LoteMaximoKg { get; set; }
    public decimal LotePadraoKg { get; set; }
    public decimal? LoteMultiploKg { get; set; }
    public string PoliticaResiduo { get; set; } = "NOVA_OP";
    public bool PermiteCampaign { get; set; }
    public short? LeadTimeDias { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; }
}

public class ProdutoCreateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string? DescricaoCurta { get; set; }
    public short IdTipoProduto { get; set; }
    public short IdFamiliaLiga { get; set; }
    public short IdUnidade { get; set; }
    public decimal LoteMinimoKg { get; set; }
    public decimal LoteMaximoKg { get; set; }
    public decimal LotePadraoKg { get; set; }
    public decimal? LoteMultiploKg { get; set; }
    public string PoliticaResiduo { get; set; } = "NOVA_OP";
    public bool PermiteCampaign { get; set; } = true;
    public short? LeadTimeDias { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; } = true;
}

public class ProdutoUpdateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string? DescricaoCurta { get; set; }
    public short IdTipoProduto { get; set; }
    public short IdFamiliaLiga { get; set; }
    public short IdUnidade { get; set; }
    public decimal LoteMinimoKg { get; set; }
    public decimal LoteMaximoKg { get; set; }
    public decimal LotePadraoKg { get; set; }
    public decimal? LoteMultiploKg { get; set; }
    public string PoliticaResiduo { get; set; } = "NOVA_OP";
    public bool PermiteCampaign { get; set; }
    public short? LeadTimeDias { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; }
}
