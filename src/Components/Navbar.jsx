import React from "react";
import Page_btn from "./Page_btn";
const btn_title = ["الرئيسية", "المدونة", "من نحن"];
export default function Navbar() {
  return (
    <div className=" bg-dark p-3 py-1 d-flex justify-content-between align-items-center position-fixed top-0 w-100">
      <div className="text-white">
        <p className=" left   fw-bolder fs-4">عدسة</p>
        <p className="">عالم التصوير الفوتوغرافي</p>
      </div>
      <span className=" border-1 border border-light p-2 rounded-5 w-f">
        {btn_title.map((title) => (
          <Page_btn btn_title={title} />
        ))}
      </span>
      <button className=" fw-bold bg-warning border-0 p-3 px-4 rounded-5">
        ابدأ بالقراءة
      </button>
    </div>
  );
}
