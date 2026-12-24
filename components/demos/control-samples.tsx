"use client";

import { useState } from "react";
import { Field, Input } from "@/components/ui/field";
import { Segmented } from "@/components/ui/segmented";
import { Slider } from "@/components/ui/slider";

const VIEWS = [{ value: "list", label: "List" }, { value: "board", label: "Board" }, { value: "map", label: "Map" }] as const;

export function ControlSamples() {
  const [view, setView] = useState<(typeof VIEWS)[number]["value"]>("list");
  return (
    <div className="grid gap-7">
      <div className="grid justify-items-start gap-1.5">
        <p className="font-medium">Segmented control</p>
        <Segmented label="View" value={view} onChange={setView} options={VIEWS} />
      </div>
      <div className="grid gap-1.5">
        <p className="font-medium">Slider</p>
        <Slider label="Sample amount" defaultValue={[60]} />
      </div>
      <Field label="Unit number" hint="As it appears on the lease">
        {(wiring) => <Input placeholder="4B" {...wiring} />}
      </Field>
      <Field label="Phone number" error="Add the area code, for example 902 555 0134.">
        {(wiring) => <Input type="tel" defaultValue="555 0134" {...wiring} />}
      </Field>
    </div>
  );
}
