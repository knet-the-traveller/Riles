"use client";

import { RileysChatContent } from "./RileysChatContent";

/** @deprecated Mobile bottom drawer — desktop uses RileysChatContent side dock in AppShell */
interface RileysChatDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function RileysChatDrawer({ open, onClose }: RileysChatDrawerProps) {
  if (!open) return null;
  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-[58] bg-black/45 backdrop-blur-[2px]"
        aria-label="Close Rileys chat"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 z-[59] flex">
        <RileysChatContent open={open} onClose={onClose} variant="dock" />
      </div>
    </>
  );
}
