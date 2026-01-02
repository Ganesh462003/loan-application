import React, { useEffect } from "react";

const Advisor = () => {
  useEffect(() => {
    window.location.href = "tel:8897234972";
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Connecting you to an advisor...</h2>
      <p>If the call does not start automatically,</p>
      <a href="tel:8897234972">Click here to call</a>
    </div>
  );
};

export default Advisor;
