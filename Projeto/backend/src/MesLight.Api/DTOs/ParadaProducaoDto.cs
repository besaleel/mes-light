namespace MesLight.Api.DTOs;

public class ParadaProducaoDto
{
    public int Id { get; set; }
    public int IdOpOperacao { get; set; }
    public int? IdEquipamento { get; set; }
    public string? EquipamentoDescricao { get; set; }
    public short IdMotivoParada { get; set; }
    public string? MotivoParadaDescricao { get; set; }
    public DateTime HoraInicio { get; set; }
    public DateTime? HoraFim { get; set; }
    public decimal? DuracaoMin { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
    public DateTime CriadoEm { get; set; }
}

public class ParadaProducaoCreateDto
{
    public int IdOpOperacao { get; set; }
    public int? IdEquipamento { get; set; }
    public short IdMotivoParada { get; set; }
    public DateTime HoraInicio { get; set; }
    public DateTime? HoraFim { get; set; }
    public decimal? DuracaoMin { get; set; }
    public string? Observacoes { get; set; }
    public int? CriadoPor { get; set; }
}

public class ParadaProducaoUpdateDto
{
    public int IdOpOperacao { get; set; }
    public int? IdEquipamento { get; set; }
    public short IdMotivoParada { get; set; }
    public DateTime HoraInicio { get; set; }
    public DateTime? HoraFim { get; set; }
    public decimal? DuracaoMin { get; set; }
    public string? Observacoes { get; set; }
}
