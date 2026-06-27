import { useState, type ReactNode } from "react";
import { useForm, Controller } from "react-hook-form";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, AlertCircle, Loader2, ArrowRight, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { submitInquiry, type InquiryInput } from "../../lib/inquiries";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { cn } from "../ui/utils";

type FormValues = InquiryInput & { company_hp?: string };

const topics = [
  "Operations Management",
  "Customer Success & Client Experience",
  "Process Improvement & SOPs",
  "CRM, Reporting & Workflows",
  "Real Estate Operations",
  "E-commerce Operations",
  "Fractional / Ongoing Partnership",
  "Something else",
];

const budgets = [
  "Not sure yet",
  "Project-based",
  "Monthly retainer",
  "Fractional partnership",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { name: "", email: "", company: "", website: "", topic: "", budget: "", message: "" },
  });

  const onSubmit = async (values: FormValues) => {
    // Honeypot: bots fill hidden fields; humans don't.
    if (values.company_hp) return;
    setStatus("submitting");
    try {
      const { company_hp, ...payload } = values;
      void company_hp;
      await submitInquiry(payload);
      setStatus("success");
      toast.success("Inquiry sent — I'll be in touch soon.");
      reset();
    } catch {
      setStatus("error");
      toast.error("Something went wrong. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-2xl border border-border bg-card p-10 text-center"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-[var(--secondary)] text-[var(--accent)]">
          <CheckCircle2 className="size-8" />
        </span>
        <h3 className="mt-6">Thank you — your inquiry is on its way.</h3>
        <p className="mt-3 max-w-md text-muted-foreground">
          I read every message personally and typically reply within one to two
          business days. Talk soon.
        </p>
        <Button
          variant="outline"
          className="mt-7 rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5"
          onClick={() => setStatus("idle")}
        >
          <RotateCcw className="size-4" />
          Send another
        </Button>
      </motion.div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border border-border bg-card p-7 md:p-8" noValidate>
      {/* honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        {...register("company_hp")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required error={errors.name?.message}>
          <Input
            placeholder="Your name"
            aria-invalid={!!errors.name}
            {...register("name", { required: "Please enter your name" })}
          />
        </Field>
        <Field label="Email address" required error={errors.email?.message}>
          <Input
            type="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            {...register("email", {
              required: "Please enter your email",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email" },
            })}
          />
        </Field>
        <Field label="Company / business">
          <Input placeholder="Company name" {...register("company")} />
        </Field>
        <Field label="Website">
          <Input placeholder="https://" {...register("website")} />
        </Field>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field label="What do you need help with?" required error={errors.topic?.message}>
          <Controller
            control={control}
            name="topic"
            rules={{ required: "Please choose a focus area" }}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger aria-invalid={!!errors.topic} className="w-full bg-input-background">
                  <SelectValue placeholder="Select a focus area" />
                </SelectTrigger>
                <SelectContent>
                  {topics.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
        <Field label="Engagement type" hint="optional">
          <Controller
            control={control}
            name="budget"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger className="w-full bg-input-background">
                  <SelectValue placeholder="Select engagement type" />
                </SelectTrigger>
                <SelectContent>
                  {budgets.map((b) => (
                    <SelectItem key={b} value={b}>{b}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Message" required error={errors.message?.message}>
          <Textarea
            rows={5}
            placeholder="Tell me a little about your business and where the friction is..."
            aria-invalid={!!errors.message}
            {...register("message", {
              required: "Please add a short message",
              minLength: { value: 10, message: "A little more detail helps" },
            })}
          />
        </Field>
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 flex items-center gap-2 text-sm text-destructive"
          >
            <AlertCircle className="size-4" />
            Something went wrong sending your message. Please try again.
          </motion.p>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="mt-7 w-full rounded-full transition-transform hover:-translate-y-0.5"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send Inquiry
            <ArrowRight className="size-4" />
          </>
        )}
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Your details are only used to respond to your inquiry.
      </p>
    </form>
  );
}

function Field({
  label,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label className="flex items-center gap-1.5 text-foreground">
        {label}
        {required && <span className="text-[var(--gold)]">*</span>}
        {hint && <span className="text-xs font-normal text-muted-foreground">({hint})</span>}
      </Label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn("flex items-center gap-1.5 text-xs text-destructive")}
          >
            <AlertCircle className="size-3.5" />
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
