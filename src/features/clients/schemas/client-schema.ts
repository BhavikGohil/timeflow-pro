import { z } from "zod";

export const createClientSchema = z.object({
  name: z.string().trim().min(2, "Client name is required").max(100),

  contactPerson: z.string().trim().max(100).optional(),

  email: z
    .string()
    .trim()
    .email("Invalid email address")
    .optional()
    .or(z.literal("")),

  phone: z.string().trim().max(20).optional(),
});

export const updateClientSchema =
  createClientSchema.partial();

export const clientSchema = createClientSchema;

export type CreateClientInput = z.infer<
  typeof createClientSchema
>;

export type UpdateClientInput = z.infer<
  typeof updateClientSchema
>;

export type ClientFormValues = CreateClientInput;