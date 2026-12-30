---
name: visual-erp
description: Padrão visual do ERP da SL Óleos para tabelas, formulários, painel, modais e celular. Use antes de criar ou alterar qualquer tela em index.html.
---
# Padrão visual do ERP

Identidade "Aço e óleo": cores só das variáveis `--ds-*` do bloco `sl-skin`, fonte IBM Plex. Sem cor nova.

## Tabelas (a tela principal de um ERP)
- Cabeçalho fixo ao rolar; linhas com a mesma altura; divisória fina no lugar de bordas pesadas.
- Texto à esquerda; número à direita, com `font-variant-numeric: tabular-nums` e unidade discreta.
- A primeira coluna identifica o registro. Ações no fim da linha, sempre na mesma posição.
- Cor só para situação que pede ação, sempre com texto junto. Nunca só a cor.

## Painel
- Primeiro o que exige ação hoje (atrasos, abaixo do mínimo, a vencer), depois os totais.
- Todo número diz o que é e leva à lista que o explica.

## Formulários e modais
- Campos agrupados por assunto, rótulo sempre visível, obrigatório indicado.
- Um botão principal por tela. Ação destrutiva separada e com `uiConfirm`.
- Ao salvar: botão bloqueado e "Salvando..."; sucesso só depois da confirmação do banco.
- Erro diz o que houve e o que fazer, sem apagar o que foi digitado.

## Vazio e carregando
- Lista vazia explica o motivo (sem cadastro ou filtro sem resultado) e oferece o próximo passo.

## Celular (até 768px)
- Área de toque de pelo menos 44px; tabela larga vira cartão ou rola dentro da própria área.
- Campo com fonte de 16px ou mais, para o iPhone não ampliar a tela.

## Conferência
Fotografar antes e depois em 1366px e 390px, conferir contraste mínimo de 4,5:1 no texto e textos em português profissional.
