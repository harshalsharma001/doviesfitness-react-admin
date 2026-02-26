import { useEffect } from "react";
import { useBlocker } from "react-router-dom";

export default function Blocker() {
  const blocker = useBlocker(true);

  useEffect(() => {
    if (blocker.state === "blocked") {
      const confirmLeave = window.confirm(
        "Changes that you made may not be saved. Do you want to leave?"
      );
      if (confirmLeave) {
        blocker.proceed();
      } else {
        blocker.reset();
      }
    }
  }, [blocker.state]);

  return null;
}
