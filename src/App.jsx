import Info_card from "./Components/Info_card";
import Navbar from "./Components/Navbar";
import Card from "./Components/Card";
import Mark from "./Components/Mark";
import Info_card_2 from "./Components/Info_card_2";
import Info_card_3 from "./Components/Info_card_3";
import Footer from "./Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <br />
      <div className=" d-flex flex-column gap-5 justify-content-around text-center w-50 m-auto">
        <p className=" text-white bg-danger p-2 px-4 rounded-5 fs-5 m-auto ">
          مرحباً بك في عدسة
        </p>
        <h1 className=" fs-1 fw-bolder">
          اكتشف
          <span className=" text-warning"> فن </span>
          التصوير الفوتوغرافي
        </h1>
        <p className=" text-secondary">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.استكشف
          المقالات
        </p>
        <div className=" d-flex justify-content-between align-items-center">
          <button className="bg-warning border-0 p-3 rounded-pill">
            استكشف المقالات
          </button>
          <button className=" text-white bg-black border-1 p-3 rounded-pill">
            استكشف المقالات
          </button>
        </div>
      </div>
      <div className="w-75  m-auto mt-5 d-flex justify-content-between align-items-center">
        <Info_card tx1={6} tx2={"كاتب"} />
        <Info_card tx1={4} tx2={"تصنيفات"} />
        <Info_card tx1={"+10 الف"} tx2="قارئ" />
        <Info_card tx1={"+50"} tx2={"مقالة"} />
      </div>
      <div className="my-5 ">
        <span className="text-white bg-danger p-2 px-4 rounded-5 fs-5 ">
          مميز
        </span>
        <h1 className=" my-4">مقالات مختارة</h1>
      </div>
      <div className="d-flex justify-content-between align-items-center px-4">
        <Mark txt={"مميز"} />

        <button className="bg-warning border-0 p-2 px-4 rounded-3">
          عرض الكل
        </button>
      </div>
      <Card />
      <Card />
      <Card />
      <div className="d-flex flex-column justify-content-between align-items-center gap-3">
        <Mark txt={"التصنيفات"} />
        <h1 className=" fw-bolder">استكشف حسب الموضوع</h1>
        <p className=" fw-semibold text-secondary">
          اعثر على محتوى مصمم حسب اهتماماتك
        </p>
      </div>
      <div className="w-100 mt-5 d-flex justify-content-between align-items-center px-4">
        <Info_card_2 txt1={"إضاءة"} txt2={"3 مقالة"} />
        <Info_card_2 txt1={"بورنريه"} txt2={"3 مقالة"} />
        <Info_card_2 txt1={"مناظر طبيعية"} txt2={"2 مقالة"} />
        <Info_card_2 txt1={"تقنيات"} txt2={"5 مقالة"} />
        <Info_card_2 txt1={"معدات"} txt2={"3 مقالة"} />
      </div>
      <div className="my-5 px-4">
        <span className="text-white bg-danger p-2 px-4 rounded-5 fs-5 ">
          الأحدث
        </span>
        <h1 className=" my-4">أحدث المقالات</h1>
      </div>
      <div className="d-flex justify-content-between align-items-center px-4">
        <p className="text-secondary">محتوى جديد طازج من المطبعة</p>
        <button className="bg-warning border-0 p-2 px-4 rounded-3">
          عرض جميع المقالات
        </button>
      </div>
      <div className=" d-flex justify-content-between align-items-center m-4">
        <Info_card_3 />
        <Info_card_3 />
        <Info_card_3 />
      </div>
      <div className=" text-center bg-dark m-4 rounded-4 p-5 d-flex flex-column align-items-center gap-4 justify-content-between">
        <p className="p-0 m-0 fs-1 fw-bold">اشترك في نشرتنا الإخبارية</p>
        <p className="p-0 m-0 ">
          احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
        </p>
        <input
          placeholder="أدخل بريدك الإلكتروني"
          type="text"
          name=""
          id=""
          className=" rounded-4 p-3 w-75 bg-black border-0"
        />
        <button className="bg-warning border-0 w-75 p-3 rounded-4">
          إشترك الأن
        </button>
        <div className=" d-flex align-items-center w-75">
          <div className="w-25">
            <div className="w-25 h-25 d-flex gap-2">
              <img
                className="w-100 rounded-circle"
                src="../One of the greatest player-manager combinations this competition has ever seen. 🤍🐐(JPG).jpg"
                alt=""
              />
              <img
                className="w-100 rounded-circle"
                src="../One of the greatest player-manager combinations this competition has ever seen. 🤍🐐(JPG).jpg"
                alt=""
              />
              <img
                className="w-100 rounded-circle"
                src="../One of the greatest player-manager combinations this competition has ever seen. 🤍🐐(JPG).jpg"
                alt=""
              />
            </div>
          </div>
          <p className=" text-secondary p-0 m-0">انضم لـ <span className="fw-bolder text-white">+10,000</span> مصور بدون إزعاج</p>
        </div>
        <p className=" text-secondary">إلغاء الاشتراك في أي وقت</p>
      </div>
      <Footer/>
    </>
  );
}
// rfc
// camle case
