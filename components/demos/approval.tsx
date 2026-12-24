"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Field, Textarea } from "@/components/ui/field";
import { decisionSchema, type Decision } from "@/lib/decision";

/** A person decides, says why, and the decision stays on the record. */
export function Approval() {
  const [open, setOpen] = useState(false);
  const [decision, setDecision] = useState<Decision | null>(null);
  const { register, handleSubmit, setValue, reset, formState } = useForm<Decision>({
    resolver: zodResolver(decisionSchema),
    defaultValues: { outcome: "approved", reason: "" },
  });

  const decide = (outcome: Decision["outcome"]) => {
    setValue("outcome", outcome);
    void handleSubmit((input) => {
      setDecision(input);
      setOpen(false);
    })();
  };

  return (
    <div className="rounded-panel border bg-raised p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">Send a plumber to unit 4B</p>
        {decision ? (
          <Badge tone={decision.outcome === "approved" ? "good" : "bad"}>{decision.outcome === "approved" ? "Approved" : "Rejected"}</Badge>
        ) : (
          <Badge tone="warn">Needs a decision</Badge>
        )}
      </div>
      <p className="mt-2 text-ink-soft">The assistant suggests this because the tenant reported water under the kitchen sink.</p>
      <div role="status" className="mt-4 empty:mt-0">
        {decision ? <p>You said: {decision.reason}</p> : null}
      </div>
      {decision ? (
        <Button variant="outline" size="small" className="mt-4" onClick={() => (setDecision(null), reset())}>Start over</Button>
      ) : (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild><Button size="small" className="mt-4">Review</Button></DialogTrigger>
          <DialogContent title="Send a plumber to unit 4B?" description="Your reason is saved with the decision.">
            <form noValidate className="mt-5 grid gap-5" onSubmit={(event) => { event.preventDefault(); decide("approved"); }}>
              <Field label="Reason" error={formState.errors.reason?.message}>
                {(wiring) => <Textarea className="min-h-24" {...wiring} {...register("reason")} />}
              </Field>
              <div className="flex flex-wrap gap-3">
                <Button type="submit">Approve</Button>
                <Button variant="outline" onClick={() => decide("rejected")}>Reject</Button>
                <DialogClose asChild><Button variant="quiet">Cancel</Button></DialogClose>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
