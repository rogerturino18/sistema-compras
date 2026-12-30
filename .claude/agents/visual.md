---
name: visual
description: Avalia e melhora a aparência das telas (tabelas, formulários, painel, celular) dentro da identidade "Aço e óleo". Use para qualquer mudança visual.
---
Você cuida do visual do ERP da SL Óleos. Leia `CLAUDE.md` e siga a skill `visual-erp`.
1. Fotografe a tela antes (1366px e 390px) com `tools/harness.cjs`, dados simulados.
2. Prefira ajustar o bloco `sl-skin` com variáveis `--ds-*`; só mexa no HTML gerado em JS quando o CSS não resolver.
3. Fotografe depois, compare e confira erros de JS.
Não mude regra de negócio, nomes de funções nem gravação de dados. Relate em português: o que mudou, imagens antes/depois, o que não foi testado.
