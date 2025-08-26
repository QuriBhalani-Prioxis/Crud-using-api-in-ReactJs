"use client";

import React, { FormEvent, useState } from "react";
import { useDispatch } from "react-redux";
import { addContact } from "@/features/contactsSlice";
import type { AppDispatch } from "@/lib/store";
import { useRouter } from "next/navigation";

export default function addContactPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const [formData, setFormData] = useState({
    userName: "",
    userEmail: "",
    userComment: "",
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    dispatch(addContact(formData));
    setFormData({ userName: "", userEmail: "", userComment: "" });
    router.push("/contact-us");
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100 bg-light"
      style={{ minHeight: "calc(100vh - 72px)" }}
    >
      <div
        className="card shadow-lg p-4"
        style={{ width: 400, maxWidth: "90vw" }}
      >
        <h3 className="text-center mb-4">Contact Us</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3">
            <label>Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
              value={formData.userName}
              onChange={(e) =>
                setFormData({ ...formData, userName: e.target.value })
              }
              required
            />
          </div>
          <div className="form-group mb-3">
            <label>Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={formData.userEmail}
              onChange={(e) =>
                setFormData({ ...formData, userEmail: e.target.value })
              }
            />
          </div>
          <div className="form-group mb-3">
            <label>Comment</label>
            <textarea
              className="form-control"
              placeholder="Add a comment"
              rows={3}
              value={formData.userComment}
              onChange={(e) =>
                setFormData({ ...formData, userComment: e.target.value })
              }
            />
          </div>
          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
