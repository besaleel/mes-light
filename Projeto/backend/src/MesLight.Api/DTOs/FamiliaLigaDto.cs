namespace MesLight.Api.DTOs;

public class FamiliaLigaDto
{
    public short Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public decimal SetupTrocaMin { get; set; }
    public bool PermiteCampaign { get; set; }
    public short? OrdemSequenciaPref { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; }
}

public class FamiliaLigaCreateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public decimal SetupTrocaMin { get; set; }
    public bool PermiteCampaign { get; set; } = true;
    public short? OrdemSequenciaPref { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; } = true;
}

public class FamiliaLigaUpdateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public decimal SetupTrocaMin { get; set; }
    public bool PermiteCampaign { get; set; }
    public short? OrdemSequenciaPref { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; }
}
