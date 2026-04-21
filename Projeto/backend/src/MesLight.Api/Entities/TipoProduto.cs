using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("tipo_produto")]
public class TipoProduto
{
    [Key]
    [Column("id")]
    public short Id { get; set; }

    [Column("codigo")]
    [MaxLength(20)]
    public string Codigo { get; set; } = string.Empty;

    [Column("descricao")]
    [MaxLength(100)]
    public string Descricao { get; set; } = string.Empty;

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    // Navigation
    public virtual ICollection<Produto> Produtos { get; set; } = new List<Produto>();
}
