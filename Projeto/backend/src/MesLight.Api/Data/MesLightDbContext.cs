using Microsoft.EntityFrameworkCore;
using MesLight.Api.Entities;

namespace MesLight.Api.Data;

public class MesLightDbContext : DbContext
{
    public MesLightDbContext(DbContextOptions<MesLightDbContext> options) : base(options) { }

    // Configuração Geral
    public DbSet<Usuario> Usuarios => Set<Usuario>();
    public DbSet<MotivoParada> MotivosParada => Set<MotivoParada>();
    public DbSet<TipoDefeito> TiposDefeito => Set<TipoDefeito>();

    // Produto
    public DbSet<UnidadeMedida> UnidadesMedida => Set<UnidadeMedida>();
    public DbSet<FamiliaLiga> FamiliasLiga => Set<FamiliaLiga>();
    public DbSet<FamiliaLigaCompatibilidade> FamiliasLigaCompatibilidade => Set<FamiliaLigaCompatibilidade>();
    public DbSet<TipoProduto> TiposProduto => Set<TipoProduto>();
    public DbSet<Produto> Produtos => Set<Produto>();
    public DbSet<ProdutoRegra> ProdutoRegras => Set<ProdutoRegra>();
    public DbSet<Insumo> Insumos => Set<Insumo>();

    // Recursos
    public DbSet<TipoEquipamento> TiposEquipamento => Set<TipoEquipamento>();
    public DbSet<Equipamento> Equipamentos => Set<Equipamento>();
    public DbSet<EquipAtributo> EquipAtributos => Set<EquipAtributo>();
    public DbSet<Turno> Turnos => Set<Turno>();
    public DbSet<Operador> Operadores => Set<Operador>();

    // Estrutura de Produção
    public DbSet<RoteiroProducao> RoteirosProducao => Set<RoteiroProducao>();
    public DbSet<OperacaoRoteiro> OperacoesRoteiro => Set<OperacaoRoteiro>();
    public DbSet<ListaMateriais> ListasMateriais => Set<ListaMateriais>();
    public DbSet<ListaMateriaisItem> ListaMateriaisItens => Set<ListaMateriaisItem>();
    public DbSet<ParametroQualidade> ParametrosQualidade => Set<ParametroQualidade>();
    public DbSet<CalendarioProducao> CalendariosProducao => Set<CalendarioProducao>();

    // Execução
    public DbSet<OrdemVenda> OrdensVenda => Set<OrdemVenda>();
    public DbSet<OrdemProducao> OrdensProducao => Set<OrdemProducao>();
    public DbSet<OpOrdemVendaLink> OpOrdemVendaLinks => Set<OpOrdemVendaLink>();
    public DbSet<OpOperacao> OpOperacoes => Set<OpOperacao>();
    public DbSet<Apontamento> Apontamentos => Set<Apontamento>();
    public DbSet<ParadaProducao> ParadasProducao => Set<ParadaProducao>();
    public DbSet<EstoqueProducao> EstoqueProducao => Set<EstoqueProducao>();

    // Configuração
    public DbSet<ConfiguracaoIntegracao> ConfiguracaoIntegracao => Set<ConfiguracaoIntegracao>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // FamiliaLigaCompatibilidade: duas FKs para a mesma tabela
        modelBuilder.Entity<FamiliaLigaCompatibilidade>(e =>
        {
            e.HasOne(x => x.FamiliaDe)
                .WithMany(f => f.CompatibilidadesDe)
                .HasForeignKey(x => x.IdFamiliaDe)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasOne(x => x.FamiliaPara)
                .WithMany(f => f.CompatibilidadesPara)
                .HasForeignKey(x => x.IdFamiliaPara)
                .OnDelete(DeleteBehavior.Restrict);

            e.HasIndex(x => new { x.IdFamiliaDe, x.IdFamiliaPara }).IsUnique();
        });

        // Produto: constraints e FKs
        modelBuilder.Entity<Produto>(e =>
        {
            e.HasOne(x => x.TipoProduto).WithMany(t => t.Produtos).HasForeignKey(x => x.IdTipoProduto).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.FamiliaLiga).WithMany(f => f.Produtos).HasForeignKey(x => x.IdFamiliaLiga).OnDelete(DeleteBehavior.Restrict);
            e.HasOne(x => x.Unidade).WithMany(u => u.Produtos).HasForeignKey(x => x.IdUnidade).OnDelete(DeleteBehavior.Restrict);
        });

        // ProdutoRegra: unique composta
        modelBuilder.Entity<ProdutoRegra>(e =>
        {
            e.HasIndex(x => new { x.IdProduto, x.TipoRegra, x.Parametro }).IsUnique();
        });

        // Insumo
        modelBuilder.Entity<Insumo>(e =>
        {
            e.HasOne(x => x.Unidade).WithMany(u => u.Insumos).HasForeignKey(x => x.IdUnidade).OnDelete(DeleteBehavior.Restrict);
        });

        // RoteiroProducao: unique(id_produto, versao)
        modelBuilder.Entity<RoteiroProducao>(e =>
        {
            e.HasIndex(x => new { x.IdProduto, x.Versao }).IsUnique();
        });

        // OperacaoRoteiro: unique(id_roteiro, sequencia)
        modelBuilder.Entity<OperacaoRoteiro>(e =>
        {
            e.HasIndex(x => new { x.IdRoteiro, x.Sequencia }).IsUnique();
        });

        // ListaMateriais: unique(id_produto, versao)
        modelBuilder.Entity<ListaMateriais>(e =>
        {
            e.HasIndex(x => new { x.IdProduto, x.Versao }).IsUnique();
        });

        // EquipAtributo: unique(id_equipamento, atributo)
        modelBuilder.Entity<EquipAtributo>(e =>
        {
            e.HasIndex(x => new { x.IdEquipamento, x.Atributo }).IsUnique();
        });

        // OpOrdemVendaLink: unique(id_op, id_ov)
        modelBuilder.Entity<OpOrdemVendaLink>(e =>
        {
            e.HasIndex(x => new { x.IdOp, x.IdOv }).IsUnique();
        });

        // Evitar cascade delete em tabelas com múltiplas FKs
        foreach (var relationship in modelBuilder.Model.GetEntityTypes()
            .SelectMany(e => e.GetForeignKeys()))
        {
            if (relationship.DeleteBehavior == DeleteBehavior.Cascade)
                relationship.DeleteBehavior = DeleteBehavior.Restrict;
        }
    }
}
