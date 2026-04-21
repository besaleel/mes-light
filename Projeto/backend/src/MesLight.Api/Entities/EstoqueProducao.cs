using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("estoque_producao")]
public class EstoqueProducao
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_produto")]
    public int IdProduto { get; set; }

    [Column("id_op")]
    public int? IdOp { get; set; }

    [Column("lote")]
    [MaxLength(40)]
    public string? Lote { get; set; }

    [Column("quantidade")]
    public decimal Quantidade { get; set; }

    [Column("tipo_movimento")]
    [MaxLength(20)]
    public string TipoMovimento { get; set; } = string.Empty;

    [Column("data_movimento")]
    public DateTime DataMovimento { get; set; } = DateTime.Now;

    [Column("referencia_ov")]
    [MaxLength(30)]
    public string? ReferenciaOv { get; set; }

    [Column("observacoes")]
    [MaxLength(200)]
    public string? Observacoes { get; set; }

    [Column("criado_por")]
    public int? CriadoPor { get; set; }

    // Navigation
    [ForeignKey(nameof(IdProduto))]
    public virtual Produto? Produto { get; set; }

    [ForeignKey(nameof(IdOp))]
    public virtual OrdemProducao? OrdemProducao { get; set; }

    [ForeignKey(nameof(CriadoPor))]
    public virtual Usuario? UsuarioCriador { get; set; }
}
