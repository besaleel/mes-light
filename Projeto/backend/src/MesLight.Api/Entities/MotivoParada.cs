using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("motivo_parada")]
public class MotivoParada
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

    [Column("categoria_oee")]
    [MaxLength(20)]
    public string CategoriaOee { get; set; } = string.Empty;

    [Column("impacta_oee")]
    public bool ImpactaOee { get; set; } = true;

    [Column("ativo")]
    public bool Ativo { get; set; } = true;
}
