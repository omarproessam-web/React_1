import React from "react";

export default function Link_lest({ txt1, txt2, txt3, txt4 }) {
  return (
    <>
      <span className=" d-flex  gap-2 align-items-center">
        <div className=" bg-warning p-1 px-4 rounded-pill m-0"></div>
        <h4 className="m-0 p-0 fs-5">{txt1}</h4>
      </span>{" "}
      <div className=" d-flex flex-column me-3 mt-3">
        <span className=" text-secondary fw-lighter mt-2">{txt2}</span>
        <span className=" text-secondary fw-lighter mt-2">{txt3}</span>
        <span className=" text-secondary fw-lighter mt-2">{txt4}</span>
      </div>
    </>
  );
}
