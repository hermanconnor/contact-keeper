import { api } from "@/lib/api";
import {
  currentUserResponseSchema,
  type User,
} from "@/features/auth/auth.schemas";
import {
  changePasswordResponseSchema,
  type ChangePasswordInput,
  type ChangePasswordResponse,
  type DeleteAccountInput,
  type UpdateProfileInput,
} from "./account.schemas";

export async function updateProfileRequest(
  input: UpdateProfileInput,
): Promise<User> {
  const payload: UpdateProfileInput = {
    ...(input.name !== undefined ? { name: input.name.trim() } : {}),
    ...(input.email !== undefined ? { email: input.email.trim() } : {}),
  };

  const { data } = await api.patch("/users/me", payload);

  return currentUserResponseSchema.parse(data).user;
}

export async function changePasswordRequest(
  input: ChangePasswordInput,
): Promise<ChangePasswordResponse> {
  const { data } = await api.put("/users/me/password", input);

  return changePasswordResponseSchema.parse(data);
}

export async function deleteAccountRequest(
  input: DeleteAccountInput,
): Promise<void> {
  await api.delete("/users/me", { data: input });
}
