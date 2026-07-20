/*
   Copyright (C), 2024-2025, Sugar Ray
   Author: Sugar Ray
   FileName: ContactForm.jsx
   Version: 1.0.0
   Creation: 26/11/2025
   Last modification: 20/07/2026
*/

import { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { profile } from "../Constants/constants";

const isFormSubmitSuccess = (data) =>
  data.success === true ||
  data.success === "true" ||
  (typeof data.message === "string" &&
    data.message.toLowerCase().includes("activation"));

const ContactForm = () => {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = e.target;
    const formData = new FormData(form);
    const firstName = String(formData.get("from_first") || "").trim();
    const lastName = String(formData.get("from_last") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const fullName = `${firstName} ${lastName}`.trim();

    const payload = new FormData();
    payload.append("name", fullName);
    payload.append("email", email);
    payload.append("message", message);
    payload.append("_replyto", email);
    payload.append("_subject", `Portfolio message from ${fullName}`);
    payload.append("_template", "table");
    payload.append("_captcha", "false");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(profile.email)}`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
          },
          body: payload,
        }
      );

      const data = await response.json().catch(() => ({}));

      if (
        typeof data.message === "string" &&
        data.message.includes("HTML files")
      ) {
        throw new Error(
          "The contact form must be opened through a live site or dev server, not as a local file."
        );
      }

      if (!response.ok || !isFormSubmitSuccess(data)) {
        throw new Error(data.message || "Failed to send message");
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage(
        error instanceof Error && error.message
          ? `${error.message} You can also email me directly at ${profile.email}.`
          : `Something went wrong. Please try again or email me directly at ${profile.email}.`
      );
    }
  };

  const isSending = status === "sending";
  const isSent = status === "sent";

  return (
    <div
      className="justify-center"
      style={{
        backgroundImage:
          "url(https://uploads-ssl.webflow.com/62e3ee10882dc50bcae8d07a/631a5d4631d4c55a475f3e34_noise-50.png)",
        width: "100%",
        height: "95%",
        boxShadow: "2px 2px 10px rgba(0, 0, 0, 0.2)",
      }}
    >
      <div>
        <h2
          style={{ fontFamily: "Morganite Bold, sans-serif" }}
          className="message text-7xl bg-primary-400 p-2 rounded-xl text-grayscale-200 text-center rounded-br-[0%] relative shadow-2xl"
        >
          <Typewriter words={["LET'S GET IN TOUCH!"]} loop={true} />
          &nbsp;
        </h2>
      </div>
      <div className="w-full flex justify-center">
        <form
          id="contact_form"
          onSubmit={sendEmail}
          style={{ fontFamily: "Poppins, sans-serif" }}
          className="w-[80%] h-full flex flex-col gap-4 pt-4 text-primary-200"
        >
          <div className="w-full flex flex-col">
            <label
              htmlFor="firstname"
              style={{ fontWeight: "bold", fontSize: "18px" }}
            >
              First Name
            </label>
            <input
              className="p-[0.5em] rounded-xl text-grayscale-950 bg-primary-200"
              placeholder="Enter your First Name"
              id="firstname"
              type="text"
              name="from_first"
              required
              disabled={isSending}
            />
          </div>
          <div className="w-full flex flex-col">
            <label
              htmlFor="lastname"
              style={{ fontWeight: "bold", fontSize: "18px" }}
            >
              Last Name
            </label>
            <input
              className="p-[0.5em] rounded-xl text-grayscale-950 bg-primary-200"
              placeholder="Enter your Last Name"
              id="lastname"
              type="text"
              name="from_last"
              required
              disabled={isSending}
            />
          </div>
          <div className="w-full flex flex-col">
            <label
              htmlFor="email"
              style={{ fontWeight: "bold", fontSize: "18px" }}
            >
              E-mail
            </label>
            <input
              className="p-[0.5em] rounded-xl text-grayscale-950 bg-primary-200"
              placeholder="Enter your E-mail"
              id="email"
              type="email"
              name="email"
              required
              disabled={isSending}
            />
          </div>
          <div className="w-full flex flex-col">
            <label
              htmlFor="message"
              style={{ fontWeight: "bold", fontSize: "18px" }}
            >
              Message
            </label>
            <textarea
              className="p-[0.5em] rounded-xl text-grayscale-950 bg-primary-200"
              placeholder="Enter your message..."
              id="message"
              name="message"
              required
              disabled={isSending}
            ></textarea>
          </div>
          {status === "error" && (
            <p className="text-red-400 text-sm text-center" role="alert">
              {errorMessage}
            </p>
          )}
          {isSent && (
            <p className="text-primary-200 text-sm text-center" role="status">
              Thank you! I will get back to you as soon as possible.
            </p>
          )}
          <div className="w-full flex justify-center">
            <input
              className="w-[100px] h-[50px] bg-primary-400 rounded-xl cursor-pointer hover:bg-primary-700 mb-5 disabled:opacity-60 disabled:cursor-not-allowed"
              type="submit"
              disabled={isSending}
              value={isSending ? "Sending..." : isSent ? "Done!" : "Send"}
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
