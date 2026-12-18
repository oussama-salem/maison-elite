import { useEffect, useMemo, useRef, useState } from "react";
import { MdCreditCard, MdOutlineLocalShipping } from "react-icons/md";
import { ORDER_CONFIRMATION_DELAY } from "../../constants";
import { sendOrderConfirmationEmail } from "../../lib/sendOrderConfirmation";
import FormatCurrency from "../Shop/components/FormatCurrency";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  paymentMethod: "cod",
};

const phoneDigits = (value) => value.replace(/\D/g, "");

const paymentOptions = [
  {
    id: "cod",
    label: "Cash on delivery",
    description: "Pay when your order arrives.",
    icon: MdOutlineLocalShipping,
  },
  {
    id: "card",
    label: "Credit card",
    description: "Coming soon.",
    icon: MdCreditCard,
  },
];

const BuyNowModal = ({ isOpen, onClose, title = "Checkout", items = [], onSuccess }) => {
  const modalRef = useRef(null);
  const firstInputRef = useRef(null);
  const closeTimerRef = useRef(null);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const summaryItems = useMemo(() => items, [items]);

  const grandTotal = summaryItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const selectedPaymentOption = paymentOptions.find((option) => option.id === form.paymentMethod);

  const validate = (values) => {
    const nextErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!values.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (phoneDigits(values.phone).length < 8) {
      nextErrors.phone = "Phone number must contain at least 8 digits.";
    }

    if (!values.address.trim()) {
      nextErrors.address = "Delivery address is required.";
    }

    return nextErrors;
  };

  const isFormValid = Object.keys(validate(form)).length === 0;

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousActiveElement = document.activeElement;
    firstInputRef.current?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (!sending && event.key === "Escape") {
        onClose();
      }

      if (event.key !== "Tab" || !modalRef.current) {
        return;
      }

      const focusableElements = modalRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
      previousActiveElement?.focus?.();

    };
  }, [isOpen, onClose, sending]);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setForm(initialForm);
      setErrors({});
      setIsSubmitted(false);
      setFailed(false);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
    setErrors((currentErrors) => ({ ...currentErrors, [name]: undefined }));
  };

  const handlePaymentMethodSelect = (paymentMethod) => {
    setForm((currentForm) => ({ ...currentForm, paymentMethod }));
  };

  const handleSubmit = async (event) => {
    if (sending) { event.preventDefault(); return; }
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setFailed(false);

    if (form.paymentMethod === "card") {
      setIsSubmitted(true);
      closeTimerRef.current = window.setTimeout(() => {
        onClose();
      }, ORDER_CONFIRMATION_DELAY);
      return;
    }

    setSending(true);
    try {
      await sendOrderConfirmationEmail({
        customerName: form.fullName,
        customerEmail: form.email,
        phoneNumber: form.phone,
        deliveryAddress: form.address,
        paymentMethod: form.paymentMethod,
        items: summaryItems,
        total: grandTotal,
      });
      setIsSubmitted(true);
      onSuccess?.();
    } catch {
      setFailed(true);
      return;
    } finally {
      setSending(false);
    }
    closeTimerRef.current = window.setTimeout(onClose, ORDER_CONFIRMATION_DELAY);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (!sending && event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        ref={modalRef}
        className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-[var(--color-text)] shadow-[var(--shadow-soft)] md:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="buy-now-title"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)]">
              Quick checkout
            </p>
            <h2 id="buy-now-title" className="mt-1 text-2xl font-bold">
              {title}
            </h2>
          </div>
          <button
            type="button"
            disabled={sending}
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-lg border border-[var(--color-border)]"
            aria-label="Close checkout modal"
          >
            ×
          </button>
        </div>

        {isSubmitted ? (
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-5 text-center">
            {form.paymentMethod === "card" ? (
              <>
                <h3 className="mb-2 text-xl font-bold">Credit card service coming soon.</h3>
                <p className="text-[var(--color-text-muted)]">
                  We are preparing this payment option. Please use cash on delivery for now.
                </p>
              </>
            ) : (
              <>
                <h3 className="mb-2 text-xl font-bold">Thank you for your purchase.</h3>
                <p className="text-[var(--color-text-muted)]">
                  Support will contact you soon.
                </p>
              </>
            )}
          </div>
        ) : (
          <form inert={sending ? "" : undefined} onSubmit={handleSubmit} noValidate className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
            <div className="space-y-4">
              <div>
                <label htmlFor="fullName" className="mb-2 block text-sm font-semibold">
                  Full Name
                </label>
                <input
                  ref={firstInputRef}
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  className="form-input"
                  aria-describedby={errors.fullName ? "fullName-error" : undefined}
                  required
                />
                {errors.fullName && (
                  <p id="fullName-error" className="mt-1 text-sm text-[var(--color-accent)]">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className="form-input"
                  aria-describedby={errors.email ? "email-error" : undefined}
                  required
                />
                {errors.email && (
                  <p id="email-error" className="mt-1 text-sm text-[var(--color-accent)]">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className="form-input"
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  required
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1 text-sm text-[var(--color-accent)]">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="address" className="mb-2 block text-sm font-semibold">
                  Delivery Address
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows="4"
                  value={form.address}
                  onChange={handleChange}
                  className="form-input resize-none"
                  aria-describedby={errors.address ? "address-error" : undefined}
                  required
                />
                {errors.address && (
                  <p id="address-error" className="mt-1 text-sm text-[var(--color-accent)]">
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold">Payment Method</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {paymentOptions.map((option) => {
                    const Icon = option.icon;
                    const isSelected = form.paymentMethod === option.id;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handlePaymentMethodSelect(option.id)}
                        className={`flex min-h-[112px] items-start gap-3 rounded-2xl border p-4 text-left transition ${
                          isSelected
                            ? "border-[var(--color-accent)] bg-[var(--color-accent)]/10"
                            : "border-[var(--color-border)] bg-[var(--color-surface-muted)] hover:bg-[var(--color-surface)]"
                        }`}
                        aria-pressed={isSelected}
                      >
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--color-surface)] text-[var(--color-accent)] shadow-[var(--shadow-card)]">
                          <Icon className="text-xl" aria-hidden="true" />
                        </span>
                        <span className="min-w-0 pt-1">
                          <span className="block text-base font-semibold leading-tight text-[var(--color-text)]">
                            {option.label}
                          </span>
                          <span className="mt-1 block text-sm leading-snug text-[var(--color-text-muted)]">
                            {option.description}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                  {selectedPaymentOption?.description}
                </p>
              </div>
            </div>

            <aside className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-4">
              <h3 className="mb-3 text-lg font-bold">Order Summary</h3>
              <div className="space-y-3">
                {summaryItems.map((item) => (
                  <div key={item.id} className="flex justify-between gap-3 text-sm">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-[var(--color-text-muted)]">
                        {item.quantity} x {FormatCurrency(item.price)}
                      </p>
                    </div>
                    <p className="font-bold">{FormatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm">
                <p className="font-semibold text-[var(--color-text)]">Payment</p>
                <p className="text-[var(--color-text-muted)]">{selectedPaymentOption?.label}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-lg font-bold">
                <span>Total</span>
                <span className="text-[var(--color-accent)]">{FormatCurrency(grandTotal)}</span>
              </div>
              {failed && <p role="alert">Could not confirm your order. Check your details and try again.</p>}
              <button type="submit" className="btn-accent mt-5 w-full" disabled={!isFormValid || sending}>
                {sending ? "Sending..." : form.paymentMethod === "card" ? "Notify me" : "Buy"}
              </button>
            </aside>
          </form>
        )}
      </section>
    </div>
  );
};

export default BuyNowModal;
