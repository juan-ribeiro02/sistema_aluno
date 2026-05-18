import { z } from 'zod';

export const criarAlunoSchema = z.object({
  nome: z
    .string({ message: "O nome é obrigatório" })
    .min(3, { message: "O nome deve ter no minimo 3 caracteres" })
    .max(50, { message: "O nome deve ter no maximo 50 caracteres" }),
    
  email: z
    .string({ message: "O e-mail é obrigatório" })
    .email({ message: "Insira um e-mail válido (ex: aluno@escola.com)" }),
    
  idade: z
    .number({ message: "A idade é obrigatória" })
    .int({ message: "A idade deve ser um número inteiro" })
    .min(16, { message: "O aluno deve ter pelo menos 16 anos" })
    .max(100, { message: "Idade inválida" }),
    
  matricula: z
    .string({ message: "A matrícula é obrigatória" })
    .regex(/^\d{4}-\d{5}$/, { message: "A matrícula deve seguir o padrão XXXX-XXXXX (ex: 2026-12345)" })
});