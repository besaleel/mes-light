namespace MesLight.Api.DTOs;

public class FamiliaLigaCompatibilidadeDto
{
    public short Id { get; set; }
    public short IdFamiliaDe { get; set; }
    public string? FamiliaDeDescricao { get; set; }
    public short IdFamiliaPara { get; set; }
    public string? FamiliaParaDescricao { get; set; }
    public decimal SetupMin { get; set; }
    public bool Permitido { get; set; }
    public string? Observacoes { get; set; }
}

public class FamiliaLigaCompatibilidadeCreateDto
{
    public short IdFamiliaDe { get; set; }
    public short IdFamiliaPara { get; set; }
    public decimal SetupMin { get; set; }
    public bool Permitido { get; set; } = true;
    public string? Observacoes { get; set; }
}

public class FamiliaLigaCompatibilidadeUpdateDto
{
    public short IdFamiliaDe { get; set; }
    public short IdFamiliaPara { get; set; }
    public decimal SetupMin { get; set; }
    public bool Permitido { get; set; }
    public string? Observacoes { get; set; }
}
