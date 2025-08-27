import { useCallback, useState } from "react";

export default function useModal() {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState(null);

  const show = useCallback((payload) => {
    setData(payload);
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    setData(null);
  }, []);

  return { open, data, show, hide };
}
