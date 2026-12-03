# Aprendizados do processo RCO + IMAS

Formato: data · sintoma · causa · regra para evitar.

- 2026-10-23 · OS corretivas aprovadas não encerravam (325134, 325136) · IMAS não conclui sem Equipamento vinculado e o RCO não tinha essa informação · Colaborador escolhe o equipamento no RCO (lista do IMAS, obrigatório); OS sem equipamento aparece como FALTA EQUIPAMENTO.
- 2026-10-23 · Site entregue sobre código velho quase apagou o que o ChatGPT publicou · cópia local era a 2026-10-09.124 e o ar estava na .138 · Sempre conferir appVersion no ar e usar o zip mais recente antes de alterar.
- 2026-10-23 · Letras brancas sobre fundo claro na Revisão da OS · tema escuro sem regra para `bg-cyan-50` · Ao usar nova cor de fundo, adicionar a regra no tema escuro (globals.css).
- 2026-10-22 · OS aprovada voltava para Revisão · falha técnica do IMAS misturada com aprovação de conteúdo · "Erro do IMAS" é fila separada; a aprovação é mantida.
- 2026-10-22 · "O IMAS não confirmou todas as fotos" · contagem de fotos vinculadas lida do formulário antes de salvar · Contar pelo servidor ("tem (N) fotos vinculadas") e retomar sem reenviar fotos.
- 2026-10-22 · "Já houve tentativa de envio/encerramento" · tentativa anterior marcada no app · OS aprovada com erro vai por Reabrir OS / Forçar fechamento, que limpa só a tentativa daquela OS.
- 2026-10-22 · "Nenhuma OS pronta na fila" depois de recarregar a extensão · aba do RCO continuava com a versão antiga · Apertar F5 no RCO após recarregar a extensão.
- 2026-10-22 · "Há um formulário em edição" · aba do IMAS em formulário · Voltar à lista de OS antes de iniciar o lote.
- 2026-10-22 · OS concluída no IMAS sem baixa no RCO (323902, 324277, 324278) · baixa não confirmada · Botão "Já está OK no IMAS — encerrar no RCO" (supervisor).
- 2026-10-22 · OS 323139 e 323175 concluídas no IMAS sem relatório no RCO · nenhum relatório para a extensão baixar · Marcar como concluída direto no RCO (supervisor).
- 2026-10-22 · 324314 concluída à mão com equipamento errado e 0 fotos · fechamento manual sem conferir · Conferir equipamento e fotos antes de concluir à mão.
- Ferramenta: escrita de arquivo na pasta do usuário às vezes chega velha; conferir tamanho depois de gravar e regravar se diferente.
- 2026-12-01 · Dissemos que não havia bebedouro e que eram 6 portões, mas eram 11 bebedouros e 13 portões · o texto da atividade e o local não trazem o equipamento; ele só aparece dentro da OS no IMAS (tabela "Equipamento") · Antes de responder sobre o que a OS é, ler o equipamento/TAG de cada OS no IMAS (ordem_servico_form.php) e não deduzir pela atividade.
- 2026-12-01 · Troca de área/executor no RCO (Distribuir) gravou só parte das OS na primeira passada · trocar a área sem esperar o salvamento de cada OS · Salvar OS por OS, aguardar, recarregar e conferir a contagem por executor até bater.
- 2026-12-01 · Extensão "RCO para IMAS" 3.1.10 não roda: todas as execuções falham com "Could not load file: 'imas.js'" (passos Navegar no IMAS / Conferir encerramento) · arquivo imas.js não carrega na extensão instalada (pasta movida/incompleta ou extensão não recarregada após atualizar) · Em chrome://extensions apertar Recarregar na extensão (ou remover e carregar de novo a pasta completa, com imas.js) e dar F5 no RCO e no IMAS; conferir em /api/imas/diagnostics que a próxima execução não falha.
- 2026-12-03 · Rotina diária do Guardião não rodou: RCO na tela de login e fila, diagnóstico e contrato respondendo 403 · não há sessão de Supervisor válida no navegador do app · Fernando precisa entrar como Supervisor no RCO (e conferir o login do IMAS) no navegador do app antes do horário da rotina; sem sessão, avisar e parar, sem digitar senha.
