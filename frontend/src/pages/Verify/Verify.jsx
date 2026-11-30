import React, { useEffect, useState } from "react";
import "./Verify.css";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Verify = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const [status, setStatus] = useState("Verifying your payment...");

  useEffect(() => {
    if (success !== "true" || !orderId) {
      setStatus("Payment Failed!");
      toast.error("Payment verification failed.");
      return;
    }

    setStatus("Order placed successfully! Redirecting...");
    toast.success("Order placed successfully!", { autoClose: 1800 });

    const redirectTimer = window.setTimeout(() => {
      navigate("/myorders", { replace: true });
    }, 2000);

    return () => window.clearTimeout(redirectTimer);
  }, [success, orderId, navigate]);

  return (
    <div className="verify">
      <div className="spinner"></div>
      <h2>{status}</h2>
    </div>
  );
};

export default Verify;
