namespace MesLight.Api.DTOs;

public class EquipamentoDto
{
    public int Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public short IdTipo { get; set; }
    public string? TipoDescricao { get; set; }
    public string? NumeroSerie { get; set; }
    public string? Fabricante { get; set; }
    public string? Modelo { get; set; }
    public short? AnoFabricacao { get; set; }
    public DateOnly? DataAquisicao { get; set; }
    public bool Ativo { get; set; }
    public string? Observacoes { get; set; }
}

public class EquipamentoCreateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public short IdTipo { get; set; }
    public string? NumeroSerie { get; set; }
    public string? Fabricante { get; set; }
    public string? Modelo { get; set; }
    public short? AnoFabricacao { get; set; }
    public DateOnly? DataAquisicao { get; set; }
    public bool Ativo { get; set; } = true;
    public string? Observacoes { get; set; }
}

public class EquipamentoUpdateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public short IdTipo { get; set; }
    public string? NumeroSerie { get; set; }
    public string? Fabricante { get; set; }
    public string? Modelo { get; set; }
    public short? AnoFabricacao { get; set; }
    public DateOnly? DataAquisicao { get; set; }
    public bool Ativo { get; set; }
    public string? Observacoes { get; set; }
}
