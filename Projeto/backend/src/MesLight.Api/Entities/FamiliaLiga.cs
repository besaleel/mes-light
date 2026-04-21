using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("familia_liga")]
public class FamiliaLiga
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

    [Column("setup_troca_min")]
    public decimal SetupTrocaMin { get; set; }

    [Column("permite_campaign")]
    public bool PermiteCampaign { get; set; } = true;

    [Column("ordem_sequencia_pref")]
    public short? OrdemSequenciaPref { get; set; }

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    // Navigation
    public virtual ICollection<Produto> Produtos { get; set; } = new List<Produto>();
    public virtual ICollection<FamiliaLigaCompatibilidade> CompatibilidadesDe { get; set; } = new List<FamiliaLigaCompatibilidade>();
    public virtual ICollection<FamiliaLigaCompatibilidade> CompatibilidadesPara { get; set; } = new List<FamiliaLigaCompatibilidade>();
}
