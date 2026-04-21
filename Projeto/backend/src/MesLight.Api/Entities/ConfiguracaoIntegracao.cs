using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MesLight.Api.Entities;

[Table("configuracao_integracao")]
public class ConfiguracaoIntegracao
{
    [Key]
    [Column("id")]
    public int Id { get; set; } = 1;

    [Column("modalidade_ativa")]
    [MaxLength(10)]
    public string ModalidadeAtiva { get; set; } = "NENHUMA";

    [Column("csv_formato_colunas")]
    public string? CsvFormatoColunas { get; set; }

    [Column("api_url")]
    [MaxLength(500)]
    public string? ApiUrl { get; set; }

    [Column("api_metodo")]
    [MaxLength(10)]
    public string? ApiMetodo { get; set; }

    [Column("api_header_auth_tipo")]
    [MaxLength(20)]
    public string? ApiHeaderAuthTipo { get; set; }

    [Column("api_header_auth_valor")]
    [MaxLength(500)]
    public string? ApiHeaderAuthValor { get; set; }

    [Column("api_body_params")]
    public string? ApiBodyParams { get; set; }

    [Column("atualizado_em")]
    public DateTime AtualizadoEm { get; set; } = DateTime.Now;
}
