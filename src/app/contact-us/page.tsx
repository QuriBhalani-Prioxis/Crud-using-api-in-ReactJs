"use client";

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/lib/store";
import Link from "next/link";
import { deleteContact, updateContact } from "@/features/contactsSlice";
import { useState } from "react";

export default function Contact() {
  const contacts = useSelector((state: RootState) => state.contacts.items);
  const dispatch = useDispatch();

  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    userName: "",
    userEmail: "",
    userComment: "",
  });

  const openEditForm = (index: number) => {
    setEditIndex(index);
    setFormData(contacts[index]);
  };

  const closeEditForm = () => {
    setEditIndex(null);
    setFormData({ userName: "", userEmail: "", userComment: "" });
  };

  const handleSave = () => {
    if (editIndex !== null) {
      dispatch(updateContact({ index: editIndex, updated: formData }));
      closeEditForm();
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <h2>Contact Us List</h2>
        <Link
          href="/addcontact"
          style={{
            padding: "10px 14px",
            borderRadius: 8,
            background: "#0d6efd",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          + Add User
        </Link>
      </div>

      {contacts.length === 0 ? (
        <p>No contacts yet. Click “+ Add User” to create one.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 12 }}>
          {contacts.map((user, index) => (
            <li
              key={index}
              style={{
                border: "1px solid #eee",
                borderRadius: 12,
                padding: 16,
                boxShadow: "0 4px 14px rgba(0,0,0,0.04)",
              }}
            >
              <div>
                <strong>Name:</strong> {user.userName}
              </div>
              <div>
                <strong>Email:</strong> {user.userEmail}
              </div>
              <div>
                <strong>Comment:</strong> {user.userComment}
              </div>

              <button
                onClick={() => openEditForm(index)}
                style={{
                  marginTop: 10,
                  marginRight: 10,
                  padding: "6px 12px",
                  background: "orange",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Edit
              </button>
              <button
                onClick={() => dispatch(deleteContact(index))}
                style={{
                  marginTop: 10,
                  padding: "6px 12px",
                  background: "red",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* ✅ White Edit Form Popup */}
      {editIndex !== null && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)", // dim background
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "#fff", // pure white form
              padding: "24px",
              borderRadius: "12px",
              width: "400px",
              maxWidth: "90%",
              boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            }}
          >
            <h3 style={{ marginBottom: 16, textAlign: "center" }}>
              Edit Contact
            </h3>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", fontWeight: 500 }}>Name:</label>
              <input
                type="text"
                value={formData.userName}
                onChange={(e) =>
                  setFormData({ ...formData, userName: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: 10,
                  border: "1px solid #ccc",
                  borderRadius: 6,
                  marginTop: 6,
                }}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", fontWeight: 500 }}>
                Email:
              </label>
              <input
                type="email"
                value={formData.userEmail}
                onChange={(e) =>
                  setFormData({ ...formData, userEmail: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: 10,
                  border: "1px solid #ccc",
                  borderRadius: 6,
                  marginTop: 6,
                }}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <label style={{ display: "block", fontWeight: 500 }}>
                Comment:
              </label>
              <textarea
                value={formData.userComment}
                onChange={(e) =>
                  setFormData({ ...formData, userComment: e.target.value })
                }
                rows={3}
                style={{
                  width: "100%",
                  padding: 10,
                  border: "1px solid #ccc",
                  borderRadius: 6,
                  marginTop: 6,
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 10,
                marginTop: 16,
              }}
            >
              <button
                onClick={handleSave}
                style={{
                  padding: "8px 14px",
                  background: "#0d6efd",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Save
              </button>
              <button
                onClick={closeEditForm}
                style={{
                  padding: "8px 14px",
                  background: "gray",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
