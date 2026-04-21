namespace MesLight.Api.DTOs;

public class TipoDefeitoDto
{
    public short Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string Classificacao { get; set; } = string.Empty;
    public bool Ativo { get; set; }
}

public class TipoDefeitoCreateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string Classificacao { get; set; } = string.Empty;
    public bool Ativo { get; set; } = true;
}

public class TipoDefeitoUpdateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public string Classificacao { get; set; } = string.Empty;
    public bool Ativo { get; set; }
}
