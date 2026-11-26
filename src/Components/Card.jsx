import React from "react";
import Mark from "./Mark";

export default function Card() {
  return (
    <>
      <div className="d-flex m-4 rounded-4 overflow-hidden">
        <div className=" w-50">
          <img
            className="w-100 h-100"
            src="../One of the greatest player-manager combinations this competition has ever seen. 🤍🐐(JPG).jpg"
            alt=""
          />
        </div>
        <div className=" bg-dark p-4 w-50">
          <Mark txt={"إضاءة"} />
          <span className=" text-secondary me-3">8 دقائق للقراءة</span>
          <p className="fs-1 fw-bolder lh-sm my-3 p-0">
            إتقان تصوير الساعة الذهبية: دليل شامل
          </p>
          <p className="text-secondary pb-5">
            تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية
            حول الإضاءة والتكوين.
          </p>
          <div className=" d-flex justify-content-between align-items-center">
            <div className="d-flex gap-2 align-items-center w-100">
              <div className="w-25 h-25">
                <img
                  className="w-100 rounded-circle"
                  src="../One of the greatest player-manager combinations this competition has ever seen. 🤍🐐(JPG).jpg"
                  alt=""
                />
              </div>
              <div className="">
                <p className="fw-bold m-0">سالم أحمد</p>
                <p className="fw-light m-0"> ١٥ يناير ٢٠٢٦</p>
              </div>
            </div>
            <a className="w-50 text-white text-decoration-none" href="">
              اقرأ المقال{" "}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
