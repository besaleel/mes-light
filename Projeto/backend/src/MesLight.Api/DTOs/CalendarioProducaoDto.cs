namespace MesLight.Api.DTOs;

public class CalendarioProducaoDto
{
    public int Id { get; set; }
    public DateOnly Data { get; set; }
    public string Tipo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public int? IdEquipamento { get; set; }
    public string? EquipamentoDescricao { get; set; }
    public TimeOnly? HoraInicio { get; set; }
    public TimeOnly? HoraFim { get; set; }
    public int? CriadoPor { get; set; }
    public string? CriadoPorNome { get; set; }
    public DateTime CriadoEm { get; set; }
}

public class CalendarioProducaoCreateDto
{
    public DateOnly Data { get; set; }
    public string Tipo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public int? IdEquipamento { get; set; }
    public TimeOnly? HoraInicio { get; set; }
    public TimeOnly? HoraFim { get; set; }
}

public class CalendarioProducaoUpdateDto
{
    public DateOnly Data { get; set; }
    public string Tipo { get; set; } = string.Empty;
    public string Descricao { get; set; } = string.Empty;
    public int? IdEquipamento { get; set; }
    public TimeOnly? HoraInicio { get; set; }
    public TimeOnly? HoraFim { get; set; }
}
