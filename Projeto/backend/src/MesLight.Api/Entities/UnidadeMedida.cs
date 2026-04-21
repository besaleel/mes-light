using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("unidade_medida")]
public class UnidadeMedida
{
    [Key]
    [Column("id")]
    public short Id { get; set; }

    [Column("sigla")]
    [MaxLength(10)]
    public string Sigla { get; set; } = string.Empty;

    [Column("descricao")]
    [MaxLength(60)]
    public string Descricao { get; set; } = string.Empty;

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    // Navigation
    public virtual ICollection<Produto> Produtos { get; set; } = new List<Produto>();
    public virtual ICollection<Insumo> Insumos { get; set; } = new List<Insumo>();
}
