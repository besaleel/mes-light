namespace MesLight.Api.DTOs;

public class ConfiguracaoIntegracaoDto
{
    public string ModalidadeAtiva { get; set; } = "NENHUMA";
    public string? CsvFormatoColunas { get; set; }
    public string? ApiUrl { get; set; }
    public string? ApiMetodo { get; set; }
    public string? ApiHeaderAuthTipo { get; set; }
    public string? ApiHeaderAuthValor { get; set; }
    public string? ApiBodyParams { get; set; }
    public DateTime AtualizadoEm { get; set; }
}

public class ImportacaoResultadoDto
{
    public int Importadas { get; set; }
    public int Duplicadas { get; set; }
    public int Erros { get; set; }
    public List<ImportacaoErroDto> ListaErros { get; set; } = new();
}

public class ImportacaoErroDto
{
    public int Linha { get; set; }
    public string Motivo { get; set; } = string.Empty;
}
