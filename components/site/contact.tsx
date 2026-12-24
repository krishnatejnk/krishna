"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Field, Input, Textarea } from "@/components/ui/field";
import { contactSchema, EMAIL, mailtoFor, type ContactInput } from "@/lib/contact";

const link = "inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4";

export function Contact() {
  const { register, handleSubmit, formState } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", message: "" },
  });
  const { errors, isSubmitSuccessful } = formState;

  return (
    <section id="contact" className="shell pt-24 lg:pt-32">
      <div className="grid gap-10 rounded-panel bg-panel p-6 sm:p-10 lg:grid-cols-2 lg:gap-20 lg:p-14">
        <div>
          <h2 className="text-section">Say hello</h2>
          <p className="mt-4 max-w-[40ch] text-lead">I&apos;m looking for my next role. If your product needs careful interfaces, I&apos;d like to hear about it.</p>
          <ul className="mt-6 grid justify-items-start">
            <li><a className={link} href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a className={link} href="https://github.com/krishnatejnk">GitHub</a></li>
            <li><a className={link} href="https://linkedin.com/in/krishnatejnk/">LinkedIn</a></li>
          </ul>
        </div>
        <form noValidate onSubmit={handleSubmit((input) => window.location.assign(mailtoFor(input)))} className="grid content-start gap-5">
          <Field label="Your name" error={errors.name?.message}>
            {(wiring) => <Input autoComplete="name" {...wiring} {...register("name")} />}
          </Field>
          <Field label="Message" error={errors.message?.message}>
            {(wiring) => <Textarea {...wiring} {...register("message")} />}
          </Field>
          <Button type="submit" className="justify-self-start">Write the email</Button>
          <p role="status" className="text-meta text-ink-soft">
            {isSubmitSuccessful
              ? `Your email app should have opened with this message. If it didn't, write to ${EMAIL}.`
              : "This opens your own email app with the message filled in. Nothing is sent from this page."}
          </p>
        </form>
      </div>
    </section>
  );
}
