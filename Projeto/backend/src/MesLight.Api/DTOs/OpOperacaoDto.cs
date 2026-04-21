namespace MesLight.Api.DTOs;

public class OpOperacaoDto
{
    public int Id { get; set; }
    public int IdOp { get; set; }
    public string? OpNumero { get; set; }
    public int IdOperacaoRot { get; set; }
    public string? OperacaoRotDescricao { get; set; }
    public short Sequencia { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public int? IdEquipamento { get; set; }
    public string? EquipamentoDescricao { get; set; }
    public decimal? TempoSetupMin { get; set; }
    public decimal? TempoCicloMin { get; set; }
    public string Status { get; set; } = "PENDENTE";
    public DateTime? DataInicio { get; set; }
    public DateTime? DataFim { get; set; }
}

public class OpOperacaoCreateDto
{
    public int IdOp { get; set; }
    public int IdOperacaoRot { get; set; }
    public short Sequencia { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public int? IdEquipamento { get; set; }
    public decimal? TempoSetupMin { get; set; }
    public decimal? TempoCicloMin { get; set; }
    public string Status { get; set; } = "PENDENTE";
}

public class OpOperacaoUpdateDto
{
    public int IdOp { get; set; }
    public int IdOperacaoRot { get; set; }
    public short Sequencia { get; set; }
    public string Descricao { get; set; } = string.Empty;
    public int? IdEquipamento { get; set; }
    public decimal? TempoSetupMin { get; set; }
    public decimal? TempoCicloMin { get; set; }
    public string Status { get; set; } = "PENDENTE";
    public DateTime? DataInicio { get; set; }
    public DateTime? DataFim { get; set; }
}
