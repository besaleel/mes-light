using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("op_operacao")]
public class OpOperacao
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_op")]
    public int IdOp { get; set; }

    [Column("id_operacao_rot")]
    public int IdOperacaoRot { get; set; }

    [Column("sequencia")]
    public short Sequencia { get; set; }

    [Column("descricao")]
    [MaxLength(150)]
    public string Descricao { get; set; } = string.Empty;

    [Column("id_equipamento")]
    public int? IdEquipamento { get; set; }

    [Column("tempo_setup_min")]
    public decimal? TempoSetupMin { get; set; }

    [Column("tempo_ciclo_min")]
    public decimal? TempoCicloMin { get; set; }

    [Column("status")]
    [MaxLength(20)]
    public string Status { get; set; } = "PENDENTE";

    [Column("data_inicio")]
    public DateTime? DataInicio { get; set; }

    [Column("data_fim")]
    public DateTime? DataFim { get; set; }

    // Navigation
    [ForeignKey(nameof(IdOp))]
    public virtual OrdemProducao? OrdemProducao { get; set; }

    [ForeignKey(nameof(IdOperacaoRot))]
    public virtual OperacaoRoteiro? OperacaoRoteiro { get; set; }

    [ForeignKey(nameof(IdEquipamento))]
    public virtual Equipamento? Equipamento { get; set; }

    public virtual ICollection<Apontamento> Apontamentos { get; set; } = new List<Apontamento>();
    public virtual ICollection<ParadaProducao> Paradas { get; set; } = new List<ParadaProducao>();
}
