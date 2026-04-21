namespace MesLight.Api.DTOs;

public class MotivoParadaDto
{
    public short Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string CategoriaOee { get; set; } = string.Empty;
    public bool ImpactaOee { get; set; }
    public bool Ativo { get; set; }
}

public class MotivoParadaCreateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string CategoriaOee { get; set; } = string.Empty;
    public bool ImpactaOee { get; set; } = true;
    public bool Ativo { get; set; } = true;
}

public class MotivoParadaUpdateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string CategoriaOee { get; set; } = string.Empty;
    public bool ImpactaOee { get; set; }
    public bool Ativo { get; set; }
}
