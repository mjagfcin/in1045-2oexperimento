import mongoose, { Schema, Document } from 'mongoose';

// Interface para o documento Aluno
export interface IAluno extends Document {
  nome: string;
  cpf: string;
  email: string;
  criadoEm: Date;
  atualizadoEm: Date;
}

// Schema do Aluno
const alunoSchema = new Schema<IAluno>({
  nome: { type: String, required: true },
  cpf: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
}, {
  timestamps: { createdAt: 'criadoEm', updatedAt: 'atualizadoEm' },
});

// Índices
alunoSchema.index({ cpf: 1 });
alunoSchema.index({ email: 1 });

export default mongoose.model<IAluno>('Aluno', alunoSchema);