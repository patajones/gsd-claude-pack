<div align="center">

# GSD CLAUDE PACK

</div>

[English](README.md) · **Português** · [简体中文](README.zh-CN.md) · [日本語](README.ja-JP.md) · [한국어](README.ko-KR.md)

<div align="center">

**Um pacote de comandos e agentes Claude Code para desenvolvimento orientado por especificações.**
**Inspirado em Get Shit Done.**

</div>

---

> 🙏 **Baseado em [Get Shit Done](https://github.com/glittercowboy/get-shit-done) por TÂCHES.**
> Esta é uma adaptação independente do Claude Code do sistema de workflow original do GSD.
> Todo o crédito pelo conceito original, design do workflow e padrões de engenharia de contexto vai para o projeto GSD e sua comunidade.

---

## O que é isso?

O GSD Claude Pack traz a metodologia comprovada Get Shit Done para o Claude Code. É uma implementação nativa do Claude do poderoso sistema de workflow do GSD—sem dependências externas, sem troca de runtime. Apenas você, Claude, e um ciclo de 6 etapas testado em batalha para entregar coisas que realmente funcionam.

O projeto original GSD da TÂCHES foi pioneiro em uma abordagem sistemática para desenvolvimento de software usando Claude. Este pacote pega esses padrões comprovados e os adapta especificamente para o Claude Code, tornando mais fácil integrar ao seu workflow diário.

## Início Rápido

### Instalação

```bash
node bin/install.js --local
```

### Primeiro Projeto

```bash
/gsd:init
```

Descreva seu projeto. O agente planejador vai quebrá-lo em passos acionáveis. Depois:

```bash
/gsd:plan
```

Gere especificações detalhadas. Execute:

```bash
/gsd:execute
```

Construa o código. Verifique se funciona:

```bash
/gsd:verify
```

Depois entregue:

```bash
/gsd:ship
```

## Como Funciona

O GSD Claude Pack executa um ciclo de 6 etapas comprovado. Cada etapa se constrói na anterior:

| Etapa | Comando | O Que Acontece |
|-------|---------|----------------|
| **Init** | `/gsd:init` | Descreva seu projeto. Claude entende o escopo e restrições. |
| **Discuss** | `/gsd:discuss` | Explore ideias, casos extremos e abordagens com o agente pesquisador. |
| **Plan** | `/gsd:plan` | Gere especificações detalhadas e quebre o trabalho em tarefas concretas. |
| **Execute** | `/gsd:execute` | Construa código. O agente executor escreve, testa e refina. |
| **Verify** | `/gsd:verify` | Teste thoroughly. Pegue bugs antes que atinjam produção. |
| **Ship** | `/gsd:ship` | Entregue. O revisor garante que as portas de qualidade sejam atendidas. |

Depois que você entrega, você pode usar `next` para começar uma nova tarefa, ou `resume` para continuar a atual.

## Comandos

GSD fornece 13 comandos. Todos usam o prefixo `/gsd:`.

| Comando | Propósito | Quando Usar |
|---------|-----------|------------|
| `/gsd:init` | Inicializar um projeto | No início |
| `/gsd:discuss` | Pesquisar & explorar | Antes de planejar; quando preso em abordagem |
| `/gsd:plan` | Criar especificações detalhadas | Após discussão inicial; antes de codificar |
| `/gsd:execute` | Escrever & iterar código | Após planejamento; sempre que construir features |
| `/gsd:verify` | Testar & validar | Após cada feature; antes de entregar |
| `/gsd:ship` | Entregar & documentar | Quando pronto para finalizar e deploy |
| `/gsd:next` | Começar a próxima tarefa | Após entregar uma feature ou completar uma tarefa |
| `/gsd:quick` | Fast-track tarefas pequenas | Para correções menores, atualizações de docs, vitórias rápidas |
| `/gsd:progress` | Ver status do projeto | Verifique onde você está no ciclo |
| `/gsd:resume` | Continuar trabalho interrompido | Ao retornar a tarefas incompletas |
| `/gsd:debug` | Troubleshoot problemas | Quando algo quebra ou se comporta inesperadamente |
| `/gsd:settings` | Configurar preferências | Ajuste o comportamento do pacote Claude Code |
| `/gsd:help` | Mostrar documentação | Aprenda sobre qualquer comando em detalhe |

## Agentes

GSD usa seis agentes especializados, cada um com foco profundo. Eles lidam com diferentes estágios do workflow:

| Agente | Foco | Papel |
|--------|------|-------|
| `gsd-researcher` | Exploração & análise | Pesquisa abordagens, descobre casos extremos, explora ideias antes de comprometimento |
| `gsd-planner` | Especificação & design | Transforma requisitos em especificações detalhadas e acionáveis e quebras de tarefas |
| `gsd-executor` | Implementação & iteração | Escreve código, refina lógica, integra componentes, executa testes |
| `gsd-verifier` | Qualidade & teste | Testa features abrangentemente, valida comportamento, pega bugs |
| `gsd-reviewer` | Entrega & polimento | Revisa qualidade de código, garante melhores práticas, prepara para entrega |
| `gsd-debugger` | Solução de problemas | Diagnostica falhas, encontra causas raiz, corrige problemas complexos |

## Para Times

O GSD Claude Pack funciona melhor com times de 2–5 pessoas. Veja como:

- **Pesquisador** se aprofunda em requisitos enquanto **Planejador** esboça especificações
- **Executor** constrói enquanto **Verificador** testa em paralelo
- **Revisor** controla a porta de qualidade antes da entrega
- **Debugger** lida com escalações e bloqueadores

Atribua agentes a membros do time com base em suas forças. Cada um pode abrir sua própria sessão Claude Code com o agente em que está se focando. O contexto flui naturalmente através do ciclo de 6 etapas.

## Configuração

Crie um `.gsd.json` na raiz do seu projeto:

```json
{
  "projectName": "Meu Projeto",
  "teams": ["frontend", "backend"],
  "maxContextTokens": 100000,
  "defaultAgent": "gsd-planner",
  "autoVerify": true,
  "strictMode": false
}
```

Configurações principais:

- **projectName**: Usado em logs e contexto de agente
- **teams**: Áreas de time (ajuda agentes a escopar trabalho)
- **maxContextTokens**: Orçamento de token por chamada de agente
- **defaultAgent**: Qual agente começar com `/gsd:init`
- **autoVerify**: Executar automaticamente `/gsd:verify` após `/gsd:execute`
- **strictMode**: Enforce conformidade de especificação estritamente (útil para ambientes regulados)

## vs GSD Original

O projeto Get Shit Done original da TÂCHES foi pioneiro neste sistema de workflow e designou os padrões que o alimentam. Veja como essa adaptação do Claude Code se relaciona:

| Aspecto | GSD Original | GSD Claude Pack |
|---------|--------------|-----------------|
| **Runtimes** | Comandos customizados para Node.js, Python, shell, etc. | Apenas Claude Code nativo |
| **Backend** | Custom gsd-tools.cjs server & context engine | Pacote Claude Code auto-contido |
| **Workflow** | Ciclo de 6 etapas (init → discuss → plan → execute → verify → ship) | Ciclo de 6 etapas idêntico |
| **Agentes** | Implementa metodologia GSD através de ferramentas | Agentes nativos do Claude (gsd-researcher, gsd-planner, etc.) |
| **Dependência** | Requer ferramentas externas & coordenação | Zero dependências externas |
| **Integração** | Funciona através de Cursor, VSCode, terminais | Integrado diretamente no Claude Code |
| **Caso de Uso** | Workflow de desenvolvimento completo através de linguagens | Desenvolvimento primeiro em Claude no Claude Code |

GSD Claude Pack **não é** um substituto para o GSD original. É uma adaptação independente que traz o workflow comprovado do GSD diretamente para o Claude Code. Se você usa o GSD original, você reconhecerá os padrões imediatamente.

## Licença

MIT

---

<div align="center">

**Com gratidão a [TÂCHES](https://github.com/glittercowboy) e o projeto [Get Shit Done](https://github.com/glittercowboy/get-shit-done) por pioneerar este sistema de workflow.**

</div>
