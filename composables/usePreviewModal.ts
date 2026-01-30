import type { SafeProduct } from "~/types";

interface previewModalStore {
  isOpen: boolean;
  selectProduct?: SafeProduct;
}

const state = reactive<previewModalStore>({
  isOpen: false,
  selectProduct: undefined,
});

export default () => {
  // @ts-ignore
  const { selectProduct, isOpen } = toRefs(state);
  const onOpen = (payload: SafeProduct) => {
    ((state.isOpen = true), (state.selectProduct = payload));
  };
  const onClose = () => {
    ((state.isOpen = false), (state.selectProduct = undefined));
  };

  return {
    onClose,
    onOpen,
    selectProduct,
    isOpen,
  };
};
