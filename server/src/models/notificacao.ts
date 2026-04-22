import mongoose, { Schema, Document } from 'mongoose';

// Interface para o documento Notificacao
export interface INotificacao extends Document {
  alunoId: mongoose.Types.ObjectId;
  data: Date;
  avaliacoesPendentes: string[];
  enviado: boolean;
  criadoEm: Date;
  atualizadoEm: Date;
}

// Schema da Notificacao
const notificacaoSchema = new Schema<INotificacao>({
  alunoId: { type: Schema.Types.ObjectId, ref: 'Aluno', required: true },
  data: { type: Date, required: true },
  avaliacoesPendentes: [{ type: String }],
  enviado: { type: Boolean, default: false },
}, {
  timestamps: { createdAt: 'criadoEm', updatedAt: 'atualizadoEm' },
});

// Índice único por aluno e data
notificacaoSchema.index({ alunoId: 1, data: 1 }, { unique: true });

export default mongoose.model<INotificacao>('Notificacao', notificacaoSchema);