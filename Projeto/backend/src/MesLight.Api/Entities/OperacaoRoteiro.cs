using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("operacao_roteiro")]
public class OperacaoRoteiro
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_roteiro")]
    public int IdRoteiro { get; set; }

    [Column("sequencia")]
    public short Sequencia { get; set; }

    [Column("descricao")]
    [MaxLength(150)]
    public string Descricao { get; set; } = string.Empty;

    [Column("id_tipo_equip")]
    public short? IdTipoEquip { get; set; }

    [Column("tempo_setup_min")]
    public decimal? TempoSetupMin { get; set; }

    [Column("tempo_ciclo_min")]
    public decimal TempoCicloMin { get; set; }

    [Column("requer_operador")]
    public bool? RequerOperador { get; set; } = true;

    [Column("instrucoes")]
    public string? Instrucoes { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    // Navigation
    [ForeignKey(nameof(IdRoteiro))]
    public virtual RoteiroProducao? Roteiro { get; set; }

    [ForeignKey(nameof(IdTipoEquip))]
    public virtual TipoEquipamento? TipoEquipamento { get; set; }

    public virtual ICollection<ParametroQualidade> ParametrosQualidade { get; set; } = new List<ParametroQualidade>();
}
