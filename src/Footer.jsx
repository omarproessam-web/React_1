import React from "react";
import Link_lest from "./Components/Link_lest";

export default function Footer() {
  return (
    <div>
      <div className="row border-bottom mb-4 p-4">
        <div className="col-3">
          <div className=" mb-3">
            <span className="bg-danger p-2 px-3 rounded-3 m-0 ms-3 fs-4 fw-bolder">
              ع
            </span>
            <p className="d-inline fw-bold fs-3">عدسة</p>
          </div>
          <p className=" text-secondary">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
            ونصائح عملية لتطوير مهاراتكم.
          </p>
        </div>

        <div className="col-3">
          <Link_lest
            txt1={"استكشف"}
            txt2={"الرئيسية"}
            txt3={"المدونة"}
            txt4={"من نحن"}
          />
        </div>
        <div className="col-3">
          <Link_lest
            txt1={"التصنيفات"}
            txt2={"إضاءة"}
            txt3={"بورتريه"}
            txt4={"مناظر طبيعي"}
          />
        </div>
        <div className="col-3">
          <Link_lest txt1={"ابقى على اطلاع"} />
          <p className="text-secondary fw-lighter">
            اشترك للحصول على أحدث المقالات والتحديثات.
          </p>
          <input
            placeholder="أدخل بريدك الإلكتروني"
            type="text"
            name=""
            id=""
            className=" rounded-pill p-3 w-75 bg-dark border-0"
          />
          <button className="bg-warning border-0 w-75 p-3 rounded-pill mt-3">
            إشترك الأن
          </button>
        </div>
      </div>
      <p className="p-4 py-2 d-flex justify-content-between align-items-center">
        <p className="text-secondary p-0 m-0">
          جميع الحقوق محفوظة. 🧡 2026 عدسة. صنع بكل
        </p>
        <div className=" d-flex justify-content-between align-items-center  gap-3">
            <span className="text-secondary fw-light">سياسة الخصوصية</span>
            <span className="text-secondary fw-light">شروط الخدمة</span>
        </div>
      </p>
    </div>
  );
}
