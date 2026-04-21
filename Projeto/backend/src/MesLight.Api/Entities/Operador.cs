using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("operador")]
public class Operador
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("matricula")]
    [MaxLength(30)]
    public string Matricula { get; set; } = string.Empty;

    [Column("nome")]
    [MaxLength(150)]
    public string Nome { get; set; } = string.Empty;

    [Column("id_turno_padrao")]
    public short? IdTurnoPadrao { get; set; }

    [Column("funcao")]
    [MaxLength(80)]
    public string? Funcao { get; set; }

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;

    // Navigation
    [ForeignKey(nameof(IdTurnoPadrao))]
    public virtual Turno? TurnoPadrao { get; set; }
}
