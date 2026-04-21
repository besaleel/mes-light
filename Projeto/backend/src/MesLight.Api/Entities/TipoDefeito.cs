using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("tipo_defeito")]
public class TipoDefeito
{
    [Key]
    [Column("id")]
    public short Id { get; set; }

    [Column("codigo")]
    [MaxLength(20)]
    public string Codigo { get; set; } = string.Empty;

    [Column("descricao")]
    [MaxLength(150)]
    public string Descricao { get; set; } = string.Empty;

    [Column("classificacao")]
    [MaxLength(20)]
    public string Classificacao { get; set; } = string.Empty;

    [Column("ativo")]
    public bool Ativo { get; set; } = true;
}
