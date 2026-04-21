using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("equip_atributo")]
public class EquipAtributo
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("id_equipamento")]
    public int IdEquipamento { get; set; }

    [Column("atributo")]
    [MaxLength(80)]
    public string Atributo { get; set; } = string.Empty;

    [Column("valor")]
    [MaxLength(200)]
    public string Valor { get; set; } = string.Empty;

    // Navigation
    [ForeignKey(nameof(IdEquipamento))]
    public virtual Equipamento? Equipamento { get; set; }
}
