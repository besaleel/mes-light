using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("insumo")]
public class Insumo
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("codigo")]
    [MaxLength(30)]
    public string Codigo { get; set; } = string.Empty;

    [Column("descricao")]
    [MaxLength(150)]
    public string Descricao { get; set; } = string.Empty;

    [Column("tipo")]
    [MaxLength(20)]
    public string Tipo { get; set; } = string.Empty;

    [Column("id_unidade")]
    public short IdUnidade { get; set; }

    [Column("estoque_minimo")]
    public decimal? EstoqueMinimo { get; set; }

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdUnidade))]
    public virtual UnidadeMedida? Unidade { get; set; }
}
