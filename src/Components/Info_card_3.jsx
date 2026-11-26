import React from "react";

export default function Info_card_3() {
  return (
    <div className=" w-25 overflow-hidden bg-dark rounded-4 ">
      <div className="w-100 h-50">
        <img
          src="../One of the greatest player-manager combinations this competition has ever seen. 🤍🐐(JPG).jpg"
          alt=""
          className="w-100"
        />
      </div>
      <div className="p-4">
        <p className="text-secondary fw-lighter">
          ودقائق للقراءة • ٥ يناير ٢٠٢٦
        </p>
        <p className="fw-bolder fs-3">
          {" "}
          قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية
        </p>
        <p className="text-secondary fw-lighter">
          تعلم قواعد التكوين الأساسية التي يستخدمها المصورون المحترفون لإنشاء
          صور مؤثرة بصرياً.
        </p>
      </div>
      <div className=" d-flex justify-content-between align-items-center py-4 border-top mx-4 border-secondary">
        <div className="d-flex gap-2 align-items-center w-50">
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
        <a dir="ltr" className="w-50 text-white text-decoration-none" href="">
          اقرأ المقال
        </a>
      </div>
    </div>
  );
}
