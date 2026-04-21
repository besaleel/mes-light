using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("familia_liga_compatibilidade")]
public class FamiliaLigaCompatibilidade
{
    [Key]
    [Column("id")]
    public short Id { get; set; }

    [Column("id_familia_de")]
    public short IdFamiliaDe { get; set; }

    [Column("id_familia_para")]
    public short IdFamiliaPara { get; set; }

    [Column("setup_min")]
    public decimal SetupMin { get; set; }

    [Column("permitido")]
    public bool Permitido { get; set; } = true;

    [Column("observacoes")]
    [MaxLength(255)]
    public string? Observacoes { get; set; }

    // Navigation
    [ForeignKey(nameof(IdFamiliaDe))]
    public virtual FamiliaLiga? FamiliaDe { get; set; }

    [ForeignKey(nameof(IdFamiliaPara))]
    public virtual FamiliaLiga? FamiliaPara { get; set; }
}
