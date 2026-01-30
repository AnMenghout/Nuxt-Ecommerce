import type { APIError } from "@/types";
import { useToast } from "~/components/ui/toast/use-toast";

interface state {
  isLoading: boolean;
  appError: APIError | null;
  isAlertShowModal: boolean;
}

const state = reactive<state>({
  isLoading: false,
  appError: null,
  isAlertShowModal: false,
});

export default () => {
  const { isLoading, appError, isAlertShowModal } = toRefs(state);
  const { toast } = useToast();

  const toggleLoading = (v: boolean) => {
    state.isLoading = v;
  };
  const toggAlertModal = (v: boolean) => {
    state.isAlertShowModal = v;
  };

  const toggleError = (error: null | APIError) => {
    state.appError = error;
  };

  const showError = (error: APIError) => {
    toast({
      variant: "destructive",
      title: error.statusCode + "",
      description: error.message ? error.message : error.statusMessage,
    });
  };

  const showMessage = (content: {
    title: string;
    descrption?: string;
    variant?: "destructive" | "default" | null | undefined;
  }) => {
    toast({
      variant: content.variant,
      title: content.title,
      description: content.descrption,
    });
  };

  return {
    isLoading,
    appError,
    isAlertShowModal,
    showError,
    showMessage,
    toggleError,
    toggleLoading,
    toggAlertModal,
  };
};
