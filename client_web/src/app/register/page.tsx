"use client";

import { useEffect, useState } from "react";
// import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signUp } from "@/lib/store/api/authAPI";
import { signUpAction } from "@/lib/store/actions/authActions";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/lib/store/store";

export default function RegisterPage() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [confirmEmail, setConfirmEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [profilePic, setProfilePic] = useState<File | null>(null);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingText, setLoadingText] = useState<string>("");

  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    if(!file || !file.type.startsWith("image/")) {
      setError("Please upload a valid image file.");
      return;
    }

    setProfilePic(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    console.log("Submitting form with:", { name, email, password, profilePic });
    
    try{

      if (email !== confirmEmail) {
        setError("Emails do not match.");
        setLoading(false);
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        setLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);

      if(profilePic){
        formData.append("profilePic", profilePic);
      }
      
      const timeout = setTimeout(()=>{
        setLoadingText("This is Taking longer than usual. Please wait...");
      }, 5000);

      await dispatch(signUpAction(formData, router));

      setLoading(false);

    }catch(err){
      console.error("Error during sign up:", err);
      setError("An unexpected error occurred. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", background: "#FDFAF6", padding: "24px",
    }}>
      <div style={{ width: "100%", maxWidth: "500px" }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 900, color: "#1A1410" }}>
              D<span style={{ color: "#E8820C" }}>Fund</span>
            </span>
          </Link>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.5rem",
            color: "#1A1410",
            marginTop: "12px",
          }}>
            Create your account
          </h1>
          <p style={{ fontSize: "0.88rem", color: "#8A7B6E", marginTop: "6px" }}>
             Start making a difference today.
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: "white", borderRadius: "18px",
          border: "1px solid #E2D9CC", padding: "32px 36px",
          boxShadow: "0 12px 45px rgba(26,20,16,0.06)",
        }}>

          {/* Redirect notice */}
          {searchParams.get("callbackUrl")?.includes("create-campaign") && (
            <div style={{
              background: "#FEF0DC", border: "1px solid rgba(232,130,12,0.3)",
              borderRadius: "8px", padding: "12px 16px",
              fontSize: "0.82rem", color: "#3D322A", marginBottom: "24px",
            }}>
              🔒 Please sign in to start a campaign.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "#1A1410", marginBottom: "6px" }}>
                Name
              </label>
                <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Full Name"
                style={{
                  width: "100%", padding: "11px 14px",
                  border: "1.5px solid #E2D9CC", borderRadius: "8px",
                  fontFamily: "inherit", fontSize: "0.9rem",
                  color: "#1A1410", background: "#F7F3ED", outline: "none",
                }}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "#1A1410", marginBottom: "6px" }}>
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: "100%", padding: "11px 14px",
                  border: "1.5px solid #E2D9CC", borderRadius: "8px",
                  fontFamily: "inherit", fontSize: "0.9rem",
                  color: "#1A1410", background: "#F7F3ED", outline: "none",
                }}
              />
            </div>

            {/* Confirm Email */}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "#1A1410", marginBottom: "6px" }}>
                Confirm Email
              </label>
              <input
                type="email"
                required
                value={confirmEmail}
                onChange={e => setConfirmEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: "100%", padding: "11px 14px",
                  border: "1.5px solid #E2D9CC", borderRadius: "8px",
                  fontFamily: "inherit", fontSize: "0.9rem",
                  color: "#1A1410", background: "#F7F3ED", outline: "none",
                }}
              />
            </div>

            {/* Password Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {/* Password */}
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "#1A1410", marginBottom: "6px" }}>
                  Password
                </label>

                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9CC] rounded-lg bg-[#F7F3ED] text-[#1A1410] text-sm outline-none"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label style={{ display: "block", fontSize: "0.8rem", fontWeight: 600, color: "#1A1410", marginBottom: "6px" }}>
                  Confirm Password
                </label>

                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-3 border-[1.5px] border-[#E2D9CC] rounded-lg bg-[#F7F3ED] text-[#1A1410] text-sm outline-none"
                />
              </div>
            </div>

            {/* Avatar */}
            <div style={{ marginBottom: "8px" }}>
              <label
                htmlFor="profilePicture"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  padding: "20px",
                  border: "1.5px dashed #D8C8B5",
                  borderRadius: "10px",
                  background: "#FAF7F2",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "1.5rem", color: "#E8820C" }}>
                  ↑
                </span>

                <span style={{ fontSize: "0.85rem", color: "#3D322A" }}>
                  {profilePic ? profilePic.name : "Upload profile picture"}
                </span>

                <span style={{ fontSize: "0.72rem", color: "#8A7B6E" }}>
                  PNG, JPG or WEBP (optional)
                </span>
              </label>

              <input
                id="profilePicture"
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileUpload}
                style={{ display: "none" }}
              />
            </div>

            {/* Forgot password */}
            {/* <div style={{ textAlign: "right", marginBottom: "24px" }}>
              <Link href="/forgot-password" style={{ fontSize: "0.78rem", color: "#8A7B6E", textDecoration: "none" }}>
                Forgot password?
              </Link>
            </div> */}

            {/* Error */}
            {error && (
              <div style={{
                background: "rgba(192,68,42,0.08)", border: "1px solid rgba(192,68,42,0.3)",
                borderRadius: "8px", padding: "10px 14px",
                fontSize: "0.82rem", color: "#C0442A", marginBottom: "16px",
              }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%", padding: "13px",
                background: loading ? "#8A7B6E" : "#E8820C",
                color: "#1A1410", border: "none", borderRadius: "10px",
                fontFamily: "'Playfair Display', serif",
                fontSize: "1rem", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
                boxShadow: "0 4px 20px rgba(232,130,12,0.25)",
              }}
            >
              {loading ? "Creating account…" : "Create Account →"}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "24px 0" }}>
            <div style={{ flex: 1, height: "1px", background: "#E2D9CC" }} />
            <span style={{ fontSize: "0.75rem", color: "#8A7B6E" }}>or</span>
            <div style={{ flex: 1, height: "1px", background: "#E2D9CC" }} />
          </div>

          {/* Sign in link */}
          <p style={{ textAlign: "center", fontSize: "0.85rem", color: "#8A7B6E" }}>
            Already have an account?{" "}
            <Link href={`/login${callbackUrl ? `?callbackUrl=${encodeURIComponent(callbackUrl)}` : ''}`} style={{ color: "#E8820C", fontWeight: 600, textDecoration: "none" }}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}