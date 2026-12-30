# Sistema de Gestão SL Óleos — instruções para o Claude Code

Dono: Roger Turino (administrador, SL Óleos / M.E. Massufaro Engenharia Industrial LTDA, Jaú/SP). Fala português; quer respostas curtas, mudanças testadas e relato claro do que foi e do que NÃO foi testado.

## Arquitetura
- App em arquivo único: `index.html` (HTML + CSS + JS, ~35 mil linhas). Sem build, sem framework.
- Banco: Supabase (projeto `ejksgpqnhvbuskfexbbn`, plano Free, **sem backup automático** — nunca apagar dados sem confirmar com o Roger).
- Hospedagem: push na `main` publica sozinho. URL: https://sistema-compras.rogerturino18.workers.dev/
- Repositório: `rogerturino18/sistema-compras`.
- Funções-base: `api(method,table,body,query)`, `uiConfirm`, `showToast`, `abrirModal/fecharModal`, `loadAll()`, `showTab(n)`. Modais: `.modal-bg > .modal`.
- PostgREST: POST em lote exige as mesmas chaves em todas as linhas.
- Estilo visual: bloco `<style id="sl-skin">` (design "Aço e óleo": cabeçalho grafite, menu superior em pílulas, botões táteis, IBM Plex). Use as variáveis `--ds-*`; não crie cores novas.

## Regras de trabalho
1. **Versão:** toda entrega muda o build em `index.html` e em `versao.json`. Formato: `{"build":"AAAA-MM-DD · build N"}`. Veja o último build em `versao.json` antes de incrementar.
2. **Textos da interface:** nomes profissionais, sem gírias ou informalidade (ex.: "Retorno em lote", nunca "em massa"). Português do Brasil.
3. **Testar antes de publicar:** checar sintaxe dos scripts e rodar `node tools/harness.cjs <nome>` (Playwright, dados simulados, não toca no banco). Ver `.claude/agents/testador.md`.
4. **Banco:** só leitura para investigar. Qualquer DELETE/UPDATE em massa ou migração: mostrar ao Roger o que será afetado e esperar "sim".
5. **Commit:** mensagem em português, curta; push direto na `main` só quando o Roger pedir/aprovar a entrega.
6. **Relato final:** o que mudou, o que foi testado, o que não foi testado. Sem recapitular passo a passo.
7. Backup do sistema só no computador (nunca em celular/tablet).
8. Nunca gravar senhas, chaves ou tokens no repositório.

## Ajudantes (`.claude/agents/`)
- `revisor` — segunda opinião sobre um diff antes de publicar.
- `testador` — roda a sintaxe e o harness, descreve problemas visuais e de JS.
- `banco` — audita o schema/dados do Supabase (somente leitura).

## Pontos de atenção conhecidos
- Expedição: `carregamentos`, `carregamento_itens` (coluna `qtd`), `carregamento_fotos`; sincronização com o pedido de venda em `_sincronizarCarregamentosComPV_`.
- Estrutura de equipamentos: `desenhos_recebidos`, `itens_desenho_recebido`, `montagens_recebidas`; sincronizada com a ordem pelo PDV (`sincronizarPdvEstruturaVinculada`).
- Estoque mínimo vem de `minimos_genericos` (a coluna `estoque_itens.estoque_minimo` é legado).
- `pdvs.equipamento` vem do primeiro item do pedido; o nome exibido usa `nomeEquipamentoPDV(pdv)`.

Teste de envio feito em 30/12/2026
