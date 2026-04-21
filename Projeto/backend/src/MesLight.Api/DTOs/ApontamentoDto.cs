namespace MesLight.Api.DTOs;

public class ApontamentoDto
{
    public int Id { get; set; }
    public int IdOpOperacao { get; set; }
    public int? IdOperador { get; set; }
    public string? OperadorNome { get; set; }
    public int? IdEquipamento { get; set; }
    public string? EquipamentoDescricao { get; set; }
    public short? IdTurno { get; set; }
    public string? TurnoDescricao { get; set; }
    public DateOnly DataApontamento { get; set; }
    public DateTime HoraInicio { get; set; }
    public DateTime? HoraFim { get; set; }
    public decimal QtdeProduzida { get; set; }
    public decimal QtdeRefugo { get; set; }
    public decimal QtdeRetrabalho { get; set; }
    public short? IdTipoDefeito { get; set; }
    public string? TipoDefeitoDescricao { get; set; }
    public string? ResultadoQualidade { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
    public DateTime CriadoEm { get; set; }
}

public class ApontamentoCreateDto
{
    public int IdOpOperacao { get; set; }
    public int? IdOperador { get; set; }
    public int? IdEquipamento { get; set; }
    public short? IdTurno { get; set; }
    public DateOnly DataApontamento { get; set; }
    public DateTime HoraInicio { get; set; }
    public DateTime? HoraFim { get; set; }
    public decimal QtdeProduzida { get; set; }
    public decimal QtdeRefugo { get; set; }
    public decimal QtdeRetrabalho { get; set; }
    public short? IdTipoDefeito { get; set; }
    public string? ResultadoQualidade { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
}

public class ApontamentoUpdateDto
{
    public int IdOpOperacao { get; set; }
    public int? IdOperador { get; set; }
    public int? IdEquipamento { get; set; }
    public short? IdTurno { get; set; }
    public DateOnly DataApontamento { get; set; }
    public DateTime HoraInicio { get; set; }
    public DateTime? HoraFim { get; set; }
    public decimal QtdeProduzida { get; set; }
    public decimal QtdeRefugo { get; set; }
    public decimal QtdeRetrabalho { get; set; }
    public short? IdTipoDefeito { get; set; }
    public string? ResultadoQualidade { get; set; }
    public string? Observacoes { get; set; }
}
