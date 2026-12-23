"use client";

import { useId, useRef } from "react";
import Icon from "@/components/case/Icon";
import { Button } from "@/components/mock/ui/button";

type Words = { title: string; text: string; cancel: string; confirm: string };

/** A button that asks first. The native dialog keeps the focus in and gives it back. */
export default function Confirm({
  words,
  label,
  accessibleLabel,
  size,
  onConfirm,
}: {
  words: Words;
  label: string;
  accessibleLabel?: string;
  size?: "sm";
  onConfirm: () => void;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <Button
        variant="outline"
        size={size}
        className="dk-remove"
        aria-label={accessibleLabel}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {label}
      </Button>
      <dialog ref={dialog} className="dk-dialog" aria-labelledby={`${id}-title`} aria-describedby={`${id}-text`}>
        <p id={`${id}-title`} className="dk-title">
          <Icon name="alert" inline /> {words.title}
        </p>
        <p id={`${id}-text`}>{words.text}</p>
        <div className="dk-actions">
          <Button variant="outline" onClick={() => dialog.current?.close()}>
            {words.cancel}
          </Button>
          <Button
            className="dk-danger"
            onClick={() => {
              dialog.current?.close();
              onConfirm();
            }}
          >
            {words.confirm}
          </Button>
        </div>
      </dialog>
    </>
  );
}
