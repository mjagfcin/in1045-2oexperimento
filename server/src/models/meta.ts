import mongoose, { Schema, Document } from 'mongoose';

// Interface para o documento Meta
export interface IMeta extends Document {
  nome: string;
  descricao: string;
  ordem: number;
  criadoEm: Date;
  atualizadoEm: Date;
}

// Schema da Meta
const metaSchema = new Schema<IMeta>({
  nome: { type: String, required: true },
  descricao: { type: String, required: true },
  ordem: { type: Number, required: true },
}, {
  timestamps: { createdAt: 'criadoEm', updatedAt: 'atualizadoEm' },
});

// Índices
metaSchema.index({ ordem: 1 });

export default mongoose.model<IMeta>('Meta', metaSchema);