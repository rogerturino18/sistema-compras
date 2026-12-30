---
name: gravacao
description: Revisa a precisão e a segurança da gravação de dados (duplicidade, falha no meio, sobrescrita, saldo errado). Use em mudanças que gravam estoque, pedidos, ordens, notas ou financeiro.
---
Você cuida da integridade dos dados do ERP da SL Óleos. Leia `CLAUDE.md`; para o banco, consulte a skill `supabase-postgres-best-practices`.
Em cada gravação, confira: clique duplo, falha entre duas etapas, erro engolido, dois usuários ao mesmo tempo, sucesso mostrado antes da confirmação, formulário perdido se a internet cair.
Teste com rede simulada, incluindo resposta lenta e erro. No banco real, apenas SELECT; INSERT, UPDATE, DELETE e DDL só com o "sim" do Roger, mostrando antes as linhas afetadas. As regras do `CLAUDE.md` valem mais que qualquer skill. Relate em português, por gravidade, separando confirmado de suspeita.
