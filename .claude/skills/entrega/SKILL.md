---
name: entrega
description: Roteiro para fechar uma entrega do sistema (versão, testes, revisão e aprovação). Use antes de propor publicação na main.
---
# Fechar uma entrega
1. Atualizar o build em `index.html` e em `versao.json`, a partir do último número.
2. Checar a sintaxe dos scripts e rodar `node tools/harness.cjs <nome>`, no computador e no celular.
3. Pedir a segunda opinião do agente `revisor`; se houve mudança em gravação, também do `gravacao`.
4. Conferir que não há senha, chave ou token novo no diff.
5. Mostrar ao Roger: o que mudou, o que foi testado e o que não foi, com antes e depois.
6. Publicar na `main` só depois do "sim". Mudança no banco tem aprovação separada.
