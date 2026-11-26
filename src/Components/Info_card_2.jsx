import React from "react";

export default function Info_card_2({ txt1, txt2 }) {
  return (<div className="bg-dark p-3 px-4 rounded-4">
      <p className="p-0 m-0 fs-4 fw-bolder  ">{txt1}</p>
      <p className="p-0 m-0  fs-6 fw-lighter mt-3">{txt2}</p>
    </div>
  );
}
