using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("apontamento")]
public class Apontamento
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_op_operacao")]
    public int IdOpOperacao { get; set; }

    [Column("id_operador")]
    public int? IdOperador { get; set; }

    [Column("id_equipamento")]
    public int? IdEquipamento { get; set; }

    [Column("id_turno")]
    public short? IdTurno { get; set; }

    [Column("data_apontamento")]
    public DateOnly DataApontamento { get; set; }

    [Column("hora_inicio")]
    public DateTime HoraInicio { get; set; }

    [Column("hora_fim")]
    public DateTime? HoraFim { get; set; }

    [Column("qtde_produzida")]
    public decimal QtdeProduzida { get; set; }

    [Column("qtde_refugo")]
    public decimal QtdeRefugo { get; set; }

    [Column("qtde_retrabalho")]
    public decimal QtdeRetrabalho { get; set; }

    [Column("id_tipo_defeito")]
    public short? IdTipoDefeito { get; set; }

    [Column("resultado_qualidade")]
    public string? ResultadoQualidade { get; set; }

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("criado_por")]
    public int? CriadoPor { get; set; }

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdOpOperacao))]
    public virtual OpOperacao? OpOperacao { get; set; }

    [ForeignKey(nameof(IdOperador))]
    public virtual Operador? Operador { get; set; }

    [ForeignKey(nameof(IdEquipamento))]
    public virtual Equipamento? Equipamento { get; set; }

    [ForeignKey(nameof(IdTurno))]
    public virtual Turno? Turno { get; set; }

    [ForeignKey(nameof(IdTipoDefeito))]
    public virtual TipoDefeito? TipoDefeito { get; set; }

    [ForeignKey(nameof(CriadoPor))]
    public virtual Usuario? UsuarioCriador { get; set; }
}
