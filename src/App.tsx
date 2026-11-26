import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import CourseSectionItem from "./CourseSectionItem.tsx";

function App() {
  return <>
    <Header/>
    <div className="w-[1376px] mx-auto">
      <div className="relative w-[1376px] h-[194px] overflow-hidden mt-[54px] rounded-lg border border-[#232627] bg-black">
        <img className="absolute left-0 top-0 w-full h-full object-cover blur-xl" src="/image%20205.png" alt="img" />

        <div className="relative flex flex-row justify-between w-full h-full p-8">

          <div className="flex flex-col justify-between h-full">
            <div className="flex flex-col gap-2">
              <h1 className="font-bold text-[32px] text-white">Shaxmat donalari bilan tanishuv</h1>

              <div className="flex flex-row items-center gap-2">
                <div className="flex flex-row items-center gap-3">
                  <img className="w-[28px] h-[28px]" src="/cash-outline%201.svg" alt="icon" />
                  <h3 className="font-bold text-[20px] text-white">55 000.00 uzs</h3>
                </div>
                <p className="line-through decoration-red-500 font-normal text-[#F7F9FAA3]/64 text-[14px]">160 000.00 uzs</p>
              </div>
            </div>

            <div className="flex flex-row items-center gap-4">
              <div className="flex flex-row items-center gap-1">
                <img className="w-6 h-6" src="/Difficulty%20level.svg" alt="icon" />
                <p className="font-normal text-[14px] text-[#F7F9FA99]/60">Boshlang‘ich</p>
              </div>

              <div className="flex flex-row items-center gap-1">
                <img className="w-6 h-6" src="/icons8-student_center%201.svg" alt="icon" />
                <p className="font-normal text-[14px] text-[#F7F9FA99]/60">4 ta bo‘lim</p>
              </div>

              <div className="flex flex-row items-center gap-1">
                <img className="w-6 h-6" src="/play%201.svg" alt="icon" />
                <p className="font-normal text-[14px] text-[#F7F9FA99]/60">24 ta dars</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end justify-between h-full pt-2">
            <div className="flex flex-row items-center gap-2 mr-3.5">
              <div className="flex flex-row gap-1">
                <img className="w-[28px] h-[28px]" src="/star-filled.svg" alt="icon" />
                <img className="w-[28px] h-[28px]" src="/star-filled.svg" alt="icon" />
                <img className="w-[28px] h-[28px]" src="/star-filled.svg" alt="icon" />
                <img className="w-[28px] h-[28px]" src="/star-filled.svg" alt="icon" />
                <img className="w-[28px] h-[28px]" src="/star-empty.svg" alt="icon" />
              </div>

              <div className="w-px h-4 bg-[#3D4549]"></div>

              <div className="flex flex-row items-baseline gap-1">
                <h4 className="font-medium text-[20px] text-white">4.0</h4>
                <p className="font-normal text-[14px] text-[#6d7274]">(234 ta izoh)</p>
              </div>
            </div>

            <div className="flex flex-row gap-4">
              <div className="w-[250px] h-[50px] rounded-lg bg-[#1C92E0] flex items-center justify-center">
                <h4 className="font-medium text-[16px] text-white">Kursni sotib olish</h4>
              </div>

              <div className="w-[50px] h-[50px] rounded-lg border border-white/30 bg-white/10 flex items-center justify-center">
                <img src="/heart-outline.svg" alt="icon" />
              </div>

              <div className="w-[50px] h-[50px] rounded-lg border border-white/30 bg-white/10 flex items-center justify-center">
                <img src="/share.svg" alt="icon" />
              </div>
            </div>
          </div>

        </div>
      </div>
      <div className="flex flex-row mt-6">
        <div className="w-[1018px] mt-[73px] bg-[#F7F9FA1A]">
          <CourseSectionItem title="1. Asosiy donalar"/>
          <CourseSectionItem title="2. Eng ko‘p foydalaniladigan donalar"/>
          <CourseSectionItem title="3. Mot qilish oson bo‘lgan donalar"/>
        </div>
        <div className="ml-8 mt-[73px]">
          <img className="w-[326px] h-[192px]" src="/Banners.png" alt="img"/>
        </div>
      </div>
      <h3 className="font-bold text-[28px] text-[#F7F9FA] mt-[57px]">Kurs haqida izohlar</h3>
      <div className="w-[1026px] h-auto pb-6 bg-[#1A1D1F] border border-[#1F272A] mt-[13px] mb-[64px] rounded-xl">
        <div>
          <div className="flex flex-row ">
            <img className="w-12 h-12 mt-[25px] ml-5" src="/Merchants.png" alt="img"/>
            <div>
              <h4 className="font-medium mt-6 ml-2">Jasurbek Narzullayev</h4>
              <div className="flex flex-row">
                <p className="mt-[2px] ml-2">7 Sentyabr 2022 y. 19:52</p>
                <div className="ml-3 flex flex-row gap-1">
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-empty.svg" alt="icon"/>
                </div>
                <img className="ml-[569px] mb-[26px]" src="/ellipsis-vertical%201.svg" alt="icon"/>

              </div>
              <p className="m-0">2016 yilda Nyu-Yorkda Karjakin va Karlsen shaxmat toji uchun o'yinda uchrashishdi. Keyin Norvegiya chempioni tay-brekda g'alaba qozondi va chempionlik unvonini saqlab qoldi.26 noyabr kuni Karlsen va Karuana 12-o'yinni o'tkazishadi. Oq qismlarni amerikalik boshqaradi.</p>
              <div className="w-[920px] h-[1px] bg-[#F7F9FA1A]/10 mt-3"></div>
            </div>

          </div>
        </div>

        <div>
          <div className="flex flex-row ">
            <img className="w-12 h-12 mt-[25px] ml-5" src="/Merchants.png" alt="img"/>
            <div>
              <h4 className="font-medium mt-6 ml-2">Jasurbek Narzullayev</h4>
              <div className="flex flex-row">
                <p className="mt-[2px] ml-2">7 Sentyabr 2022 y. 19:52</p>
                <div className="ml-3 flex flex-row gap-1">
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-empty.svg" alt="icon"/>
                </div>
                <img className="ml-[569px] mb-[26px]" src="/ellipsis-vertical%201.svg" alt="icon"/>

              </div>
              <p className="m-0">2016 yilda Nyu-Yorkda Karjakin va Karlsen shaxmat toji uchun o'yinda uchrashishdi. Keyin Norvegiya chempioni tay-brekda g'alaba qozondi va chempionlik unvonini saqlab qoldi.26 noyabr kuni Karlsen va Karuana 12-o'yinni o'tkazishadi. Oq qismlarni amerikalik boshqaradi.</p>
              <div className="w-[920px] h-[1px] bg-[#F7F9FA1A]/10 mt-3"></div>
            </div>

          </div>
        </div>

        <div>
          <div className="flex flex-row ">
            <img className="w-12 h-12 mt-[25px] ml-5" src="/Merchants.png" alt="img"/>
            <div>
              <h4 className="font-medium mt-6 ml-2">Jasurbek Narzullayev</h4>
              <div className="flex flex-row">
                <p className="mt-[2px] ml-2">7 Sentyabr 2022 y. 19:52</p>
                <div className="ml-3 flex flex-row gap-1">
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-empty.svg" alt="icon"/>
                </div>
                <img className="ml-[569px] mb-[26px]" src="/ellipsis-vertical%201.svg" alt="icon"/>

              </div>
              <p className="m-0">2016 yilda Nyu-Yorkda Karjakin va Karlsen shaxmat toji uchun o'yinda uchrashishdi. Keyin Norvegiya chempioni tay-brekda g'alaba qozondi va chempionlik unvonini saqlab qoldi.26 noyabr kuni Karlsen va Karuana 12-o'yinni o'tkazishadi. Oq qismlarni amerikalik boshqaradi.</p>
              <div className="w-[920px] h-[1px] bg-[#F7F9FA1A]/10 mt-3"></div>
            </div>

          </div>
        </div>

        <div>
          <div className="flex flex-row ">
            <img className="w-12 h-12 mt-[25px] ml-5" src="/Merchants.png" alt="img"/>
            <div>
              <h4 className="font-medium mt-6 ml-2">Jasurbek Narzullayev</h4>
              <div className="flex flex-row">
                <p className="mt-[2px] ml-2">7 Sentyabr 2022 y. 19:52</p>
                <div className="ml-3 flex flex-row gap-1">
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-filled.svg" alt="icon"/>
                  <img className="w-5 h-5 " src="/star-empty.svg" alt="icon"/>
                </div>
                <img className="ml-[569px] mb-[26px]" src="/ellipsis-vertical%201.svg" alt="icon"/>

              </div>
              <p className="m-0">2016 yilda Nyu-Yorkda Karjakin va Karlsen shaxmat toji uchun o'yinda uchrashishdi. Keyin Norvegiya chempioni tay-brekda g'alaba qozondi va chempionlik unvonini saqlab qoldi.26 noyabr kuni Karlsen va Karuana 12-o'yinni o'tkazishadi. Oq qismlarni amerikalik boshqaradi.</p>
              <div className="w-[920px] h-[1px] bg-[#F7F9FA1A]/10 mt-3"></div>
            </div>

          </div>
        </div>
      </div>
    </div>
    <Footer/>
  </>
}

export default App
