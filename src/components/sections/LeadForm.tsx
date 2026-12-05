"use client";

import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Button,
  Card,
  FieldError,
  Input,
  Label,
  Link,
  TextField,
} from "@heroui/react";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  MessageCircle,
  Phone,
} from "lucide-react";
import { site as defaultSite, type Site } from "@/config/site";
import { formatRideTime, isRideTime, rideDaypart } from "@/lib/ride-time";
import defaultCopy from "../../../content/site/leadForm.json";

type Field = "name" | "phone" | "pickup" | "destination" | "date" | "time";
type FormValues = Record<Field, string>;
type FormErrors = Partial<Record<Field, string>>;
type Status = "idle" | "submitting" | "success" | "error";

const emptyValues: FormValues = {
  name: "",
  phone: "",
  pickup: "",
  destination: "",
  date: "",
  time: "",
};

const areaListId = "coverage-areas";

function formatText(template: string, values: Record<string, string>) {
  return template.replace(/\{([a-zA-Z]+)\}/g, (token, key: string) =>
    Object.hasOwn(values, key) ? values[key] : token,
  );
}

function renderText(template: string, values: Record<string, ReactNode>) {
  return template.split(/(\{[a-zA-Z]+\})/g).map((part, index) => {
    const key = part.slice(1, -1);
    return part.startsWith("{") && part.endsWith("}") && Object.hasOwn(values, key)
      ? <Fragment key={index}>{values[key]}</Fragment>
      : part;
  });
}

function localToday() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);

  return local.toISOString().slice(0, 10);
}

function formatFieldDate(value: string) {
  const [year, month, day] = value.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${day} ${months[Number(month) - 1]}, ${year}`;
}

function validate(values: FormValues, copy: typeof defaultCopy, site: Site): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const phone = values.phone.replace(/[\s-]/g, "");
  const pickup = values.pickup.trim();
  const destination = values.destination.trim();

  if (!name) {
    errors.name = copy.fields.name.requiredMessage;
  } else if (name.length < 2) {
    errors.name = copy.fields.name.invalidMessage;
  }

  if (!phone) {
    errors.phone = copy.fields.phone.requiredMessage;
  } else if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(phone)) {
    errors.phone = copy.fields.phone.invalidMessage;
  }

  if (!pickup) {
    errors.pickup = copy.fields.pickup.requiredMessage;
  } else if (pickup.length < 2) {
    errors.pickup = copy.fields.pickup.invalidMessage;
  }

  if (!destination) {
    errors.destination = copy.fields.destination.requiredMessage;
  } else if (destination.length < 2) {
    errors.destination = copy.fields.destination.invalidMessage;
  }

  if (!values.date) {
    errors.date = copy.fields.date.requiredMessage;
  } else if (values.date < localToday()) {
    errors.date = copy.fields.date.invalidMessage;
  }

  if (!values.time) {
    errors.time = copy.fields.time.requiredMessage;
  } else if (!isRideTime(values.time, site.serviceHours)) {
    errors.time = formatText(copy.fields.time.invalidTemplate, {
      serviceHours: site.serviceHours.label,
    });
  }

  return errors;
}

export default function LeadForm({
  copy = defaultCopy,
  site = defaultSite,
  preview = false,
}: { copy?: typeof defaultCopy; site?: Site; preview?: boolean } = {}) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [validatedFields, setValidatedFields] = useState<Field[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [submitted, setSubmitted] = useState<FormValues | null>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const hasValidTime = isRideTime(values.time, site.serviceHours);
  const invalidSelectedTime = values.time !== "" && !hasValidTime;
  const errors = validatedFields.length || invalidSelectedTime ? validate(values, copy, site) : {};
  const visibleError = (field: Field) =>
    validatedFields.includes(field) || (field === "time" && invalidSelectedTime)
      ? errors[field]
      : undefined;

  useEffect(() => {
    if (dateRef.current) dateRef.current.min = localToday();
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
    if (status === "error") errorRef.current?.focus();
  }, [status]);

  function update(field: Field, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setValidatedFields((current) => current.filter((key) => key !== field));
    if (status === "error") setStatus("idle");
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors = validate(values, copy, site);
    setValidatedFields(Object.keys(emptyValues) as Field[]);

    const firstError = (Object.keys(nextErrors) as Field[])[0];
    if (firstError) {
      setStatus("idle");
      document.getElementById(`ride-${firstError}`)?.focus();

      return;
    }

    if (preview) {
      setSubmitted({ ...values });
      setStatus("success");
      return;
    }

    setStatus("submitting");

    const body = new URLSearchParams({
      "form-name": "ride-request",
      name: values.name.trim(),
      phone: values.phone.replace(/[\s-]/g, ""),
      pickup: values.pickup.trim(),
      destination: values.destination.trim(),
      date: values.date,
      time: formatRideTime(values.time),
      "bot-field": "",
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) throw new Error("Request failed");

      setSubmitted({ ...values });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function resetForm() {
    setValues(emptyValues);
    setValidatedFields([]);
    setSubmitted(null);
    setStatus("idle");
  }

  const whatsappHref = submitted
    ? site.phone.whatsapp +
      "?text=" +
      encodeURIComponent(
        formatText(copy.whatsappTemplate, {
          siteName: site.name,
          name: submitted.name.trim(),
          phone: submitted.phone,
          pickup: submitted.pickup.trim(),
          destination: submitted.destination.trim(),
          date: submitted.date,
          time: formatRideTime(submitted.time),
        }),
      )
    : site.phone.whatsapp;
  const daypart = rideDaypart(values.time, site.serviceHours) as keyof typeof copy.dayparts | null;

  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className="scroll-mt-24 border-t border-border/70 bg-surface-secondary/40"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="lg:pt-2">
          <h2
            id="book-title"
            className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl"
          >
            {copy.heading}
          </h2>
          <p className="mt-3 max-w-md text-base leading-7 text-muted">
            {copy.description}
          </p>
          <p className="mt-3 text-sm text-muted">
            {formatText(copy.serviceHoursTemplate, { serviceHours: site.serviceHours.label })}
          </p>

          <div className="mt-7 grid gap-3">
            <Link
              href={site.phone.call}
              className="flex items-center gap-3 rounded-2xl border border-border/80 bg-surface p-4 no-underline shadow-surface transition-colors hover:border-accent/30 hover:no-underline"
            >
              <span className="flex size-10 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-muted">{site.labels.call}</span>
                <span className="mt-0.5 block text-sm font-medium text-foreground">
                  {site.phone.display}
                </span>
              </span>
            </Link>

            <Link
              href={site.phone.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl border border-border/80 bg-surface p-4 no-underline shadow-surface transition-colors hover:border-accent/30 hover:no-underline"
            >
              <span className="flex size-10 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                <MessageCircle className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-muted">{copy.messageLabel}</span>
                <span className="mt-0.5 block text-sm font-medium text-foreground">
                  {site.labels.whatsapp}
                </span>
              </span>
            </Link>
          </div>

          <p className="mt-5 text-xs leading-5 text-muted">
            {formatText(copy.paymentTemplate, { faresNote: site.fares.note })}
          </p>
        </div>

        <Card className="gap-0 rounded-3xl border-border/80 bg-surface p-6 shadow-overlay sm:p-8">
          {status === "success" && submitted ? (
            <div
              ref={successRef}
              tabIndex={-1}
              role="status"
              className="outline-none"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent-soft text-accent-soft-foreground">
                <CheckCircle2 className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">
                {copy.successHeading}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {renderText(copy.successTemplate, {
                  name: submitted.name.trim(),
                  pickup: <span className="font-medium text-foreground">{submitted.pickup.trim()}</span>,
                  destination: <span className="font-medium text-foreground">{submitted.destination.trim()}</span>,
                  schedule: (
                    <span className="font-medium text-foreground">
                      {formatText(copy.scheduleTemplate, {
                        date: submitted.date,
                        time: formatRideTime(submitted.time),
                      })}
                    </span>
                  ),
                  phone: submitted.phone,
                })}
              </p>

              <div className="mt-5 rounded-2xl border border-border/80 bg-surface-secondary/60 p-4">
                <p className="text-xs font-medium text-muted">{copy.nextStepHeading}</p>
                <p className="mt-1 text-sm leading-6">
                  {copy.nextStepDescription}
                </p>
                <Link
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium no-underline hover:no-underline"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {copy.sendWhatsappLabel}
                </Link>
              </div>

              <Button
                variant="secondary"
                className="mt-5 w-full font-medium"
                onPress={resetForm}
              >
                {copy.resetLabel}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold tracking-tight">
                  {copy.formHeading}
                </h3>
                <span className="text-xs text-muted">{copy.requiredNotice}</span>
              </div>

              {status === "error" ? (
                <div
                  ref={errorRef}
                  tabIndex={-1}
                  role="alert"
                  className="mt-5 flex gap-3 rounded-2xl border border-danger/25 bg-danger-soft p-4 outline-none"
                >
                  <AlertCircle
                    className="mt-0.5 size-4 shrink-0 text-danger"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-danger-soft-foreground">
                      {copy.errorHeading}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-danger-soft-foreground">
                      {renderText(copy.errorTemplate, {
                        phone: (
                          <a
                            href={site.phone.call}
                            className="font-medium underline underline-offset-4"
                          >
                            {site.phone.display}
                          </a>
                        ),
                      })}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 grid grid-cols-2 gap-4">
                <TextField
                  className="min-w-0"
                  name="name"
                  isRequired
                  isInvalid={Boolean(visibleError("name"))}
                >
                  <Label htmlFor="ride-name">{copy.fields.name.label}</Label>
                  <Input
                    id="ride-name"
                    placeholder={copy.fields.name.placeholder}
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                  />
                  <FieldError>{visibleError("name")}</FieldError>
                </TextField>

                <TextField
                  className="min-w-0"
                  name="phone"
                  type="tel"
                  isRequired
                  isInvalid={Boolean(visibleError("phone"))}
                >
                  <Label htmlFor="ride-phone">{copy.fields.phone.label}</Label>
                  <Input
                    id="ride-phone"
                    type="tel"
                    inputMode="tel"
                    placeholder={copy.fields.phone.placeholder}
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => update("phone", event.target.value)}
                  />
                  <FieldError>{visibleError("phone")}</FieldError>
                </TextField>

                <TextField
                  className="col-span-2 min-w-0 sm:col-span-1"
                  name="pickup"
                  isRequired
                  isInvalid={Boolean(visibleError("pickup"))}
                >
                  <Label htmlFor="ride-pickup">{copy.fields.pickup.label}</Label>
                  <Input
                    id="ride-pickup"
                    placeholder={copy.fields.pickup.placeholder}
                    list={areaListId}
                    value={values.pickup}
                    onChange={(event) => update("pickup", event.target.value)}
                  />
                  <FieldError>{visibleError("pickup")}</FieldError>
                </TextField>

                <TextField
                  className="col-span-2 min-w-0 sm:col-span-1"
                  name="destination"
                  isRequired
                  isInvalid={Boolean(visibleError("destination"))}
                >
                  <Label htmlFor="ride-destination">{copy.fields.destination.label}</Label>
                  <Input
                    id="ride-destination"
                    placeholder={copy.fields.destination.placeholder}
                    list={areaListId}
                    value={values.destination}
                    onChange={(event) =>
                      update("destination", event.target.value)
                    }
                  />
                  <FieldError>{visibleError("destination")}</FieldError>
                </TextField>

                <div className="min-w-0">
                  <TextField
                    name="date"
                    isRequired
                    isInvalid={Boolean(visibleError("date"))}
                  >
                    <Label htmlFor="ride-date">{copy.fields.date.label}</Label>
                    <div className="group relative min-w-0">
                      <Input
                        ref={dateRef}
                        id="ride-date"
                        type="date"
                        className={`min-w-0 w-full ${values.date ? "text-transparent focus:text-foreground" : ""}`}
                        value={values.date}
                        onChange={(event) => update("date", event.target.value)}
                      />
                      {values.date ? (
                        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-foreground group-focus-within:hidden">
                          {formatFieldDate(values.date)}
                        </span>
                      ) : null}
                    </div>
                    <FieldError>{visibleError("date")}</FieldError>
                  </TextField>
                </div>
                <TextField
                  className="min-w-0"
                  name="time"
                  isRequired
                  isInvalid={Boolean(visibleError("time"))}
                >
                  <Label htmlFor="ride-time">{copy.fields.time.label}</Label>
                  <Input
                    id="ride-time"
                    type="time"
                    className="min-w-0 w-full"
                    min={site.serviceHours.opens}
                    max={site.serviceHours.closes}
                    step={60}
                    value={values.time}
                    onChange={(event) => update("time", event.target.value)}
                    aria-describedby={hasValidTime && daypart ? "ride-time-selected" : undefined}
                  />
                  {hasValidTime && daypart ? (
                    <p id="ride-time-selected" className="text-xs text-muted" aria-live="polite">
                      {copy.dayparts[daypart]}
                    </p>
                  ) : null}
                  <FieldError>{visibleError("time")}</FieldError>
                </TextField>
              </div>

              <datalist id={areaListId}>
                {site.serviceAreas.map((area) => (
                  <option key={area} value={area} />
                ))}
              </datalist>

              <Button
                type="submit"
                size="lg"
                fullWidth
                isDisabled={status === "submitting"}
                className="mt-6 font-medium"
              >
                {status === "submitting" ? (
                  <>
                    <LoaderCircle
                      className="size-4 animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    {copy.submittingLabel}
                  </>
                ) : (
                  <>
                    {copy.submitLabel}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </>
                )}
              </Button>

              <p className="mt-3 flex items-start justify-center gap-1.5 text-center text-xs leading-5 text-muted">
                <CalendarDays
                  className="mt-0.5 size-3.5 shrink-0"
                  aria-hidden="true"
                />
                {copy.contactNotice}
              </p>
            </form>
          )}
        </Card>
      </div>
    </section>
  );
}
