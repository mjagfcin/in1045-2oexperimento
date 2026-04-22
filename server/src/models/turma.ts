import mongoose, { Schema, Document } from 'mongoose';

// Tipos para conceito
export type Conceito = 'MANA' | 'MPA' | 'MA' | null;

// Interface para Avaliacao (embutida)
export interface IAvaliacao {
  alunoId: mongoose.Types.ObjectId;
  metaId: mongoose.Types.ObjectId;
  conceito: Conceito;
}

// Interface para o documento Turma
export interface ITurma extends Document {
  topico: string;
  ano: number;
  semestre: number;
  alunos: mongoose.Types.ObjectId[];
  avaliacoes: IAvaliacao[];
  criadoEm: Date;
  atualizadoEm: Date;
}

// Schema da Turma
const turmaSchema = new Schema<ITurma>({
  topico: { type: String, required: true },
  ano: { type: Number, required: true },
  semestre: { type: Number, required: true },
  alunos: [{ type: Schema.Types.ObjectId, ref: 'Aluno' }],
  avaliacoes: [{
    alunoId: { type: Schema.Types.ObjectId, ref: 'Aluno', required: true },
    metaId: { type: Schema.Types.ObjectId, ref: 'Meta', required: true },
    conceito: { type: String, enum: ['MANA', 'MPA', 'MA', null], default: null },
  }],
}, {
  timestamps: { createdAt: 'criadoEm', updatedAt: 'atualizadoEm' },
});

// Índices
turmaSchema.index({ ano: 1, semestre: 1 });

export default mongoose.model<ITurma>('Turma', turmaSchema);