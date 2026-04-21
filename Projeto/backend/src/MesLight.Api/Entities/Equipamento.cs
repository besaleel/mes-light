using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("equipamento")]
public class Equipamento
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

    [Column("id_tipo")]
    public short IdTipo { get; set; }

    [Column("numero_serie")]
    [MaxLength(60)]
    public string? NumeroSerie { get; set; }

    [Column("fabricante")]
    [MaxLength(100)]
    public string? Fabricante { get; set; }

    [Column("modelo")]
    [MaxLength(100)]
    public string? Modelo { get; set; }

    [Column("ano_fabricacao")]
    public short? AnoFabricacao { get; set; }

    [Column("data_aquisicao")]
    public DateOnly? DataAquisicao { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    // Navigation
    [ForeignKey(nameof(IdTipo))]
    public virtual TipoEquipamento? TipoEquipamento { get; set; }

    public virtual ICollection<EquipAtributo> Atributos { get; set; } = new List<EquipAtributo>();
}
