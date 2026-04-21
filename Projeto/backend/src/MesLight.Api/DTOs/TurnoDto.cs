namespace MesLight.Api.DTOs;

public class TurnoDto
{
    public short Id { get; set; }
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public TimeOnly HoraInicio { get; set; }
    public TimeOnly HoraFim { get; set; }
    public decimal HorasDisponiveis { get; set; }
    public bool Ativo { get; set; }
}

public class TurnoCreateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public TimeOnly HoraInicio { get; set; }
    public TimeOnly HoraFim { get; set; }
    public decimal HorasDisponiveis { get; set; }
    public bool Ativo { get; set; } = true;
}

public class TurnoUpdateDto
{
    public string Codigo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public TimeOnly HoraInicio { get; set; }
    public TimeOnly HoraFim { get; set; }
    public decimal HorasDisponiveis { get; set; }
    public bool Ativo { get; set; }
}
