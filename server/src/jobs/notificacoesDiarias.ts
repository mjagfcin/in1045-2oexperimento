import * as cron from 'node-cron';
import { Notificacao } from '../models';

// Função para enviar notificações diárias
const enviarNotificacoesDiarias = async () => {
  try {
    // Buscar notificações não enviadas
    const notificacoes = await Notificacao.find({ enviado: false }).populate('alunoId', 'nome email');
    if (notificacoes.length === 0) {
      console.log('Nenhuma notificação pendente.');
      return;
    }

    // Agrupar por aluno
    const notificacoesPorAluno = notificacoes.reduce((acc, notif) => {
      const alunoId = notif.alunoId._id.toString();
      if (!acc[alunoId]) {
        acc[alunoId] = { aluno: notif.alunoId, notificacoes: [] };
      }
      acc[alunoId].notificacoes.push(notif);
      return acc;
    }, {} as Record<string, { aluno: any; notificacoes: typeof notificacoes }>);

    // Para cada aluno, enviar email consolidado
    for (const [alunoId, data] of Object.entries(notificacoesPorAluno)) {
      const { aluno, notificacoes: notifs } = data;
      const avaliacoesPendentes = notifs.flatMap(n => n.avaliacoesPendentes);

      // Simular envio de email (logar no console)
      console.log(`Enviando email para ${aluno.nome} (${aluno.email}):`);
      console.log(`Avaliações modificadas hoje: ${avaliacoesPendentes.join(', ')}`);

      // Marcar notificações como enviadas
      await Notificacao.updateMany({ alunoId, enviado: false }, { enviado: true });
    }

    console.log('Notificações diárias enviadas.');
  } catch (error) {
    console.error('Erro ao enviar notificações diárias:', error);
  }
};

// Agendar job para executar diariamente às 18:00
cron.schedule('0 18 * * *', enviarNotificacoesDiarias, {
  timezone: 'America/Sao_Paulo', // Ajustar timezone se necessário
});

console.log('Job de notificações diárias agendado para 18:00.');