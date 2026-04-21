namespace MesLight.Api.DTOs;

public class InsumoDto
{
    public int Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public short IdUnidade { get; set; }
    public string? UnidadeSigla { get; set; }
    public decimal? EstoqueMinimo { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; }
}

public class InsumoCreateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public short IdUnidade { get; set; }
    public decimal? EstoqueMinimo { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; } = true;
}

public class InsumoUpdateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string Tipo { get; set; } = string.Empty;
    public short IdUnidade { get; set; }
    public decimal? EstoqueMinimo { get; set; }
    public string? Observacoes { get; set; }
    public bool Ativo { get; set; }
}
