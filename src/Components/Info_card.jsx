import React from "react";

export default function Info_card({ tx1, tx2 }) {
  return (
    <div className="bg-warning p-4 bg-dark rounded-4 text-center fw-bolder">
      <p className="p-0 m-0 ">{tx1}</p>
      <p className="p-0 m-0 mt-3">{tx2}</p>
    </div>
  );
}
