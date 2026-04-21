using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("op_ordem_venda_link")]
public class OpOrdemVendaLink
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_op")]
    public int IdOp { get; set; }

    [Column("id_ov")]
    public int IdOv { get; set; }

    [Column("quantidade_alocada_kg")]
    public decimal QuantidadeAlocadaKg { get; set; }

    // Navigation
    [ForeignKey(nameof(IdOp))]
    public virtual OrdemProducao? OrdemProducao { get; set; }

    [ForeignKey(nameof(IdOv))]
    public virtual OrdemVenda? OrdemVenda { get; set; }
}
