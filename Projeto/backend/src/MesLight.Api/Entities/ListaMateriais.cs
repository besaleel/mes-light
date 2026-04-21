using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("lista_materiais")]
public class ListaMateriais
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_produto")]
    public int IdProduto { get; set; }

    [Column("versao")]
    public short Versao { get; set; } = 1;

    [Column("vigente")]
    public bool Vigente { get; set; }

    [Column("quantidade_base")]
    public decimal QuantidadeBase { get; set; } = 1;

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdProduto))]
    public virtual Produto? Produto { get; set; }

    public virtual ICollection<ListaMateriaisItem> Itens { get; set; } = new List<ListaMateriaisItem>();
}
