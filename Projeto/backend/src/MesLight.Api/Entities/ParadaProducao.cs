using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("parada_producao")]
public class ParadaProducao
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_op_operacao")]
    public int IdOpOperacao { get; set; }

    [Column("id_equipamento")]
    public int? IdEquipamento { get; set; }

    [Column("id_motivo_parada")]
    public short IdMotivoParada { get; set; }

    [Column("hora_inicio")]
    public DateTime HoraInicio { get; set; }

    [Column("hora_fim")]
    public DateTime? HoraFim { get; set; }

    [Column("duracao_min")]
    public decimal? DuracaoMin { get; set; }

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("criado_por")]
    public int? CriadoPor { get; set; }

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdOpOperacao))]
    public virtual OpOperacao? OpOperacao { get; set; }

    [ForeignKey(nameof(IdEquipamento))]
    public virtual Equipamento? Equipamento { get; set; }

    [ForeignKey(nameof(IdMotivoParada))]
    public virtual MotivoParada? MotivoParada { get; set; }

    [ForeignKey(nameof(CriadoPor))]
    public virtual Usuario? UsuarioCriador { get; set; }
}
