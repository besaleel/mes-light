# MES Light — Manufacturing Execution System

![Logo](Documentos/images/logo-grande.png)

> **POC** — Proof of Concept for a steel industry Manufacturing Execution System.

---

## 🇺🇸 English

### What is MES Light?

MES Light is a **Manufacturing Execution System** focused on the **steel industry**. It manages the full production cycle — from sales orders to finished goods inventory — providing real-time shop floor control, quality tracking, and OEE indicators.

### Key Features

| Module | Description |
|--------|-------------|
| **Sales Orders (OV)** | Customer order management |
| **Production Orders (OP)** | Campaign-based explosion of OVs into steelmaking heats |
| **Production Sequencer** | Drag-and-drop scheduling optimized by alloy family |
| **Shop Floor Reporting** | Real-time production logging (quantity, scrap, quality) |
| **Downtime Tracking** | Stop/start registration with OEE classification |
| **Inventory** | Automatic stock entries from production, manual exits |
| **OEE Dashboard** | Live Availability × Performance × Quality indicators |
| **Reports** | PDF generation for KPIs, scrap rates, lead time |

### Screens (25 total)

**Level 1 — Simple CRUD (10)**
Login, Units of Measure, Product Types, Equipment Types, Shifts, Defect Types, Stop Reasons, Production Calendar, Alloy Families, Family Compatibility.

**Level 2 — Intermediate (8)**
Raw Materials, Products (with lot policy), Equipment (attributes + process rates), Operators, Bill of Materials, Production Routing, Sales Orders, Product Rules.

**Level 3 — Advanced (5)**
Production Orders, OV→OP Explosion (campaign + lot fragmentation), Production Reporting, Downtime Registration, Production Inventory.

**Level 4 — Complex (2)**
Production Sequencer (drag-and-drop optimization), OEE Dashboard (real-time charts via WebSocket).

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Backend | C# .NET 9 (ASP.NET Core) |
| Frontend | Angular 20 + PrimeNG |
| Database | MS SQL Server |
| Real-Time | WebSocket |
| Reports | PDF generation |
| Runtime | Node.js 22 / npm 10 |

### Architecture Flow

```
Sales Order (OV)
       │
       ▼
OV → OP Explosion (Campaign + Lot Fragmentation)
       │
       ▼
Production Orders (Steelmaking Heats)
       │
       ▼
Sequencer (Queue Optimization)
       │
       ▼
OP Lifecycle (PLANNED → RELEASED → IN_PRODUCTION → COMPLETED)
       │
       ▼
Shop Floor Execution
  ├── Production Reporting (qty, scrap, quality)
  ├── Downtime Registration (reason, duration)
  └── Inventory (automatic entry from reporting)
       │
       ▼
OEE Dashboard + Reports
```

### Project Structure

```
MES-LIGHT/
├── Projeto/
│   ├── backend/        # .NET 9 API
│   ├── frontend/       # Angular 20 SPA
│   └── database/       # SQL Server scripts (create, seed, migrations)
├── Deploy/
│   ├── Backend/        # Published API
│   ├── Frontend/       # Built Angular app
│   └── *.bat           # Start/stop/restart scripts
└── Documentos/         # Specifications & design docs
```

---

## 🇧🇷 Português

### O que é o MES Light?

MES Light é um **Manufacturing Execution System** focado na **indústria siderúrgica**. Gerencia todo o ciclo produtivo — do pedido comercial ao estoque de produto acabado — fornecendo controle em tempo real do chão de fábrica, rastreamento de qualidade e indicadores OEE.

### Funcionalidades Principais

| Módulo | Descrição |
|--------|-----------|
| **Ordens de Venda (OV)** | Gestão de pedidos de clientes |
| **Ordens de Produção (OP)** | Explosão de OVs em corridas siderúrgicas por campaign |
| **Sequenciador de Produção** | Agendamento drag-and-drop otimizado por família de liga |
| **Apontamento de Produção** | Registro em tempo real (quantidade, refugo, qualidade) |
| **Registro de Paradas** | Abertura/fechamento com classificação OEE |
| **Estoque** | Entrada automática via apontamento, saída manual |
| **Dashboard OEE** | Indicadores Disponibilidade × Desempenho × Qualidade em tempo real |
| **Relatórios** | Geração PDF de KPIs, taxa de refugo, lead time |

### Telas (25 no total)

**Nível 1 — CRUD Simples (10)**
Login, Unidades de Medida, Tipos de Produto, Tipos de Equipamento, Turnos, Tipos de Defeito, Motivos de Parada, Calendário de Produção, Famílias de Liga, Compatibilidade entre Famílias.

**Nível 2 — Intermediário (8)**
Insumos, Produtos (com política de lote), Equipamentos (atributos + taxas de processo), Operadores, Lista de Materiais (BOM), Roteiro de Produção, Ordens de Venda, Regras do Produto.

**Nível 3 — Avançado (5)**
Ordens de Produção, Explosão OV→OP (campaign + fragmentação em lotes), Apontamento de Produção, Registro de Parada, Estoque de Produção.

**Nível 4 — Complexo (2)**
Sequenciador de Produção (otimização drag-and-drop), Dashboard OEE (gráficos em tempo real via WebSocket).

### Stack Tecnológico

| Camada | Tecnologia |
|--------|-----------|
| Backend | C# .NET 9 (ASP.NET Core) |
| Frontend | Angular 20 + PrimeNG |
| Banco de Dados | MS SQL Server |
| Tempo Real | WebSocket |
| Relatórios | Geração PDF |
| Runtime | Node.js 22 / npm 10 |

### Fluxo Arquitetural

```
Ordem de Venda (OV)
       │
       ▼
Explosão OV → OP (Campaign + Fragmentação em Lotes)
       │
       ▼
Ordens de Produção (Corridas Siderúrgicas)
       │
       ▼
Sequenciador (Otimização da Fila)
       │
       ▼
Ciclo de Vida OP (PLANEJADA → LIBERADA → EM_PRODUÇÃO → CONCLUÍDA)
       │
       ▼
Execução no Chão de Fábrica
  ├── Apontamento (qtde, refugo, qualidade)
  ├── Registro de Parada (motivo, duração)
  └── Estoque (entrada automática via apontamento)
       │
       ▼
Dashboard OEE + Relatórios
```

### Estrutura do Projeto

```
MES-LIGHT/
├── Projeto/
│   ├── backend/        # API .NET 9
│   ├── frontend/       # SPA Angular 20
│   └── database/       # Scripts SQL Server (criação, seed, migrações)
├── Deploy/
│   ├── Backend/        # API publicada
│   ├── Frontend/       # App Angular compilado
│   └── *.bat           # Scripts start/stop/restart
└── Documentos/         # Especificações e documentos de design
```

---

## Getting Started / Como Começar

### Prerequisites / Pré-requisitos

- .NET 9 SDK
- Node.js 22+
- MS SQL Server
- Angular CLI 20

### Quick Start

```bash
# Database setup
cd Projeto/database
sqlcmd -i 05-run-all.sql

# Backend
cd Projeto/backend
dotnet run

# Frontend
cd Projeto/frontend
npm install
ng serve
```

### Deploy (Windows)

```bash
cd Deploy
start-all.bat    # Start backend + frontend
stop.bat         # Stop all services
restart.bat      # Restart all
```

---

## License / Licença

This project is a **Proof of Concept (POC)** for internal evaluation purposes.

Este projeto é uma **Prova de Conceito (POC)** para fins de avaliação interna.
