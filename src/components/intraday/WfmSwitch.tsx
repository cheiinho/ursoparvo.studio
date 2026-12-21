"use client";

import { useId } from "react";
import { Switch } from "@/components/mock/ui/switch";

type Props = {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  describedBy?: string;
  labelledBy?: string;
  disabled?: boolean;
};

export default function WfmSwitch({
  checked,
  onChange,
  label,
  describedBy,
  labelledBy,
  disabled = false,
}: Props) {
  const id = useId();
  const control = (
    <Switch
      id={id}
      checked={checked}
      onCheckedChange={onChange}
      aria-describedby={describedBy}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : label}
      disabled={disabled}
    />
  );
  if (labelledBy) return control;
  return (
    <span className="inline-flex items-center gap-2">
      {control}
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
    </span>
  );
}
