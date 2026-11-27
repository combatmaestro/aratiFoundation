"use client";

import {
  createContext,
  useContext,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

type ContactRequestContextValue = {
  openContactRequest: () => void;
};

const ContactRequestContext =
  createContext<ContactRequestContextValue | null>(null);

export function ContactRequestProvider({
  children,
}: {
  children: ReactNode;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [statusMessage, setStatusMessage] = useState("");

  function openContactRequest() {
    setStatusMessage("");
    formRef.current?.reset();
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  function closeContactRequest() {
    dialogRef.current?.close();
    formRef.current?.reset();
    setStatusMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatusMessage(
      "Not sent: secure request handling is not connected yet. Your entries have not been transmitted or saved.",
    );
  }

  function handleBackdropClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeContactRequest();
    }
  }

  return (
    <ContactRequestContext.Provider value={{ openContactRequest }}>
      {children}
      <dialog
        aria-describedby="contact-dialog-description contact-dialog-notice"
        aria-labelledby="contact-dialog-title"
        className="contact-dialog"
        onClick={handleBackdropClick}
        onClose={() => {
          formRef.current?.reset();
          setStatusMessage("");
        }}
        ref={dialogRef}
      >
        <div className="dialog-heading">
          <div>
            <p className="eyebrow">CALLBACK REQUEST</p>
            <h2 id="contact-dialog-title">Talk to our team</h2>
          </div>
          <button
            aria-label="Close callback request"
            className="dialog-close"
            onClick={closeContactRequest}
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <p className="dialog-intro" id="contact-dialog-description">
          Share the best way to reach you. No treatment details are needed.
        </p>

        <p className="form-notice" id="contact-dialog-notice">
          Callback requests aren&apos;t available yet.
        </p>

        <form className="callback-form" onSubmit={handleSubmit} ref={formRef}>
          <div className="form-fields">
            <label className="form-field" htmlFor="callback-name">
              Your name
              <input
                autoComplete="name"
                id="callback-name"
                maxLength={80}
                minLength={2}
                name="name"
                placeholder="Name"
                required
              />
            </label>

            <label className="form-field" htmlFor="callback-phone">
              Phone number
              <input
                autoComplete="tel"
                id="callback-phone"
                inputMode="tel"
                maxLength={25}
                name="phone"
                pattern="[+]?[0-9]{8,15}"
                placeholder="e.g. +919876543210"
                required
                title="Enter 8 to 15 digits, with an optional leading plus sign."
                type="tel"
              />
            </label>

            <label className="form-field" htmlFor="callback-state">
              State
              <select
                defaultValue=""
                id="callback-state"
                name="state"
                required
              >
                <option disabled value="">
                  Choose your state
                </option>
                <option value="odisha">Odisha</option>
                <option value="jharkhand">Jharkhand</option>
                <option value="chhattisgarh">Chhattisgarh</option>
              </select>
            </label>

            <label
              className="form-field form-field-time"
              htmlFor="callback-time"
            >
              Preferred callback time
              <select
                defaultValue=""
                id="callback-time"
                name="preferredTime"
                required
              >
                <option disabled value="">
                  Choose a time
                </option>
                <option value="morning">Morning</option>
                <option value="afternoon">Afternoon</option>
                <option value="evening">Evening</option>
                <option value="anytime">Any time</option>
              </select>
            </label>
          </div>

          <label className="consent-field">
            <input name="contactConsent" required type="checkbox" />
            <span>I agree to be contacted about this callback request.</span>
          </label>

          <div className="dialog-actions">
            <button className="button button-primary" type="submit">
              Request a callback <span aria-hidden="true">↗</span>
            </button>
            <button
              className="dialog-cancel"
              onClick={closeContactRequest}
              type="button"
            >
              Close
            </button>
          </div>

          <p aria-live="polite" className="form-status" role="status">
            {statusMessage}
          </p>
        </form>
      </dialog>
    </ContactRequestContext.Provider>
  );
}

export function useContactRequest() {
  const context = useContext(ContactRequestContext);

  if (!context) {
    throw new Error(
      "useContactRequest must be used within ContactRequestProvider.",
    );
  }

  return context;
}
