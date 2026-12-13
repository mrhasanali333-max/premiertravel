"use client";

import { Mail } from "lucide-react";
import { FormEvent, useState } from "react";

export function HomeNewsletter() {
  const [message, setMessage] = useState("");

  function subscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Subscription service is not connected yet.");
  }

  return (
    <form className="newsletter-form" onSubmit={subscribe}>
      <label className="newsletter-field">
        <Mail size={16} />
        <input type="email" required aria-label="Email address" placeholder="Enter your email address" />
      </label>
      <button type="submit">Subscribe</button>
      {message && <span className="newsletter-status" role="status">{message}</span>}
    </form>
  );
}
