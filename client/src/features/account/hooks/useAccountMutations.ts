import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/features/auth/hooks/useAuth";
import { accountKeys } from "../account.queries";
import type {
  ChangePasswordInput,
  DeleteAccountInput,
  UpdateProfileInput,
} from "../account.schemas";
import {
  changePasswordRequest,
  deleteAccountRequest,
  updateProfileRequest,
} from "../account.api";

export const useAccountMutations = () => {
  const queryClient = useQueryClient();
  const { applyPasswordChangeSession, completeAccountDeletion } = useAuth();

  const updateProfile = useMutation({
    mutationFn: (input: UpdateProfileInput) => updateProfileRequest(input),
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(accountKeys.me(), updatedUser);
      queryClient.invalidateQueries({ queryKey: accountKeys.me() });
    },
  });

  const changePassword = useMutation({
    mutationFn: (input: ChangePasswordInput) => changePasswordRequest(input),
    onSuccess: async (result) => {
      await applyPasswordChangeSession(result.accessToken);
      queryClient.invalidateQueries({ queryKey: accountKeys.all });
    },
  });

  const deleteAccount = useMutation({
    mutationFn: (input: DeleteAccountInput) => deleteAccountRequest(input),
    onSuccess: () => {
      completeAccountDeletion();
    },
  });

  return { updateProfile, changePassword, deleteAccount };
};
