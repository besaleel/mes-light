using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("produto")]
public class Produto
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

    [Column("descricao_curta")]
    [MaxLength(60)]
    public string? DescricaoCurta { get; set; }

    [Column("id_tipo_produto")]
    public short IdTipoProduto { get; set; }

    [Column("id_familia_liga")]
    public short IdFamiliaLiga { get; set; }

    [Column("id_unidade")]
    public short IdUnidade { get; set; }

    [Column("lote_minimo_kg")]
    public decimal LoteMinimoKg { get; set; }

    [Column("lote_maximo_kg")]
    public decimal LoteMaximoKg { get; set; }

    [Column("lote_padrao_kg")]
    public decimal LotePadraoKg { get; set; }

    [Column("lote_multiplo_kg")]
    public decimal? LoteMultiploKg { get; set; }

    [Column("politica_residuo")]
    [MaxLength(20)]
    public string PoliticaResiduo { get; set; } = "NOVA_OP";

    [Column("permite_campaign")]
    public bool PermiteCampaign { get; set; } = true;

    [Column("lead_time_dias")]
    public short? LeadTimeDias { get; set; }

    [Column("observacoes")]
    public string? Observacoes { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    [Column("atualizado_em")]
    public DateTime AtualizadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdTipoProduto))]
    public virtual TipoProduto? TipoProduto { get; set; }

    [ForeignKey(nameof(IdFamiliaLiga))]
    public virtual FamiliaLiga? FamiliaLiga { get; set; }

    [ForeignKey(nameof(IdUnidade))]
    public virtual UnidadeMedida? Unidade { get; set; }

    public virtual ICollection<ProdutoRegra> Regras { get; set; } = new List<ProdutoRegra>();
    public virtual ICollection<RoteiroProducao> Roteiros { get; set; } = new List<RoteiroProducao>();
    public virtual ICollection<ListaMateriais> ListasMateriais { get; set; } = new List<ListaMateriais>();
}
