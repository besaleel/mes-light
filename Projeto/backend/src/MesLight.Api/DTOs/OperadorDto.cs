namespace MesLight.Api.DTOs;

public class OperadorDto
{
    public int Id { get; set; }
    public string Matricula { get; set; } = string.Empty;
    public string Nome { get; set; } = string.Empty;
    public short? IdTurnoPadrao { get; set; }
    public string? TurnoDescricao { get; set; }
    public string? Funcao { get; set; }
    public bool Ativo { get; set; }
}

public class OperadorCreateDto
{
    public string Matricula { get; set; } = string.Empty;
    public string Nome { get; set; } = string.Empty;
    public short? IdTurnoPadrao { get; set; }
    public string? Funcao { get; set; }
    public bool Ativo { get; set; } = true;
}

public class OperadorUpdateDto
{
    public string Matricula { get; set; } = string.Empty;
    public string Nome { get; set; } = string.Empty;
    public short? IdTurnoPadrao { get; set; }
    public string? Funcao { get; set; }
    public bool Ativo { get; set; }
}
