using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("lista_materiais_item")]
public class ListaMateriaisItem
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_lista")]
    public int IdLista { get; set; }

    [Column("id_insumo")]
    public int IdInsumo { get; set; }

    [Column("quantidade")]
    public decimal Quantidade { get; set; }

    [Column("percentual_perda")]
    public decimal? PercentualPerda { get; set; }

    [Column("id_operacao")]
    public int? IdOperacao { get; set; }

    [Column("observacoes")]
    [MaxLength(200)]
    public string? Observacoes { get; set; }

    // Navigation
    [ForeignKey(nameof(IdLista))]
    public virtual ListaMateriais? ListaMateriais { get; set; }

    [ForeignKey(nameof(IdInsumo))]
    public virtual Insumo? Insumo { get; set; }

    [ForeignKey(nameof(IdOperacao))]
    public virtual OperacaoRoteiro? Operacao { get; set; }
}
