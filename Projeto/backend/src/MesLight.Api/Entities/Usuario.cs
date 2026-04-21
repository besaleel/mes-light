using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("usuario")]
public class Usuario
{
    [Key]
    [Column("id")]
    public int Id { get; set; }

    [Column("login_rede")]
    [MaxLength(60)]
    public string LoginRede { get; set; } = string.Empty;

    [Column("nome_completo")]
    [MaxLength(150)]
    public string NomeCompleto { get; set; } = string.Empty;

    [Column("email")]
    [MaxLength(150)]
    public string? Email { get; set; }

    [Column("perfil")]
    [MaxLength(30)]
    public string Perfil { get; set; } = "OPERADOR";

    [Column("ativo")]
    public bool Ativo { get; set; } = true;

    [Column("ultimo_acesso")]
    public DateTime? UltimoAcesso { get; set; }

    [Column("criado_em")]
    public DateTime CriadoEm { get; set; } = DateTime.Now;
}
