import { create } from "zustand";

interface DialogProps {
  open: boolean;
  setOpen: (oepn: boolean) => void;
}

export const useDialog = create<DialogProps>((set) => ({
  open: false,
  setOpen: (open: boolean) => set({ open: open }),
}));
