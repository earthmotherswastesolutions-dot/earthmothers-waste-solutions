import React from "react";

export default function Donate() {
  return (
    <div style={{ padding: 40 }}>
      <h2>Support Our Cause</h2>
      <p>Your donation empowers women and protects the environment.</p>
      <form action="https://www.paypal.com/donate" method="post" target="_blank">
        <button>Donate via PayPal</button>
      </form>
    </div>
  );
}
