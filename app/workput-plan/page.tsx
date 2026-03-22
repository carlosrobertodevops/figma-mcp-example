import { Anton, Inter_Tight } from "next/font/google";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "600"],
});

const imgBanner = "http://localhost:3845/assets/8178ff0f02a6904d7f2933ba70a67051b3bf022a.png";
const imgMonday = "http://localhost:3845/assets/c44110f507b4b7a0e0cc715e08be6dc8c52aadf1.png";
const imgTuesday = "http://localhost:3845/assets/ada9f3788ae619743af15da1e0ace94ab075a3b5.png";
const imgThursday = "http://localhost:3845/assets/d53372eb254eb066af8dabc1f2f7bf415f9ef451.png";
const imgFriday = "http://localhost:3845/assets/773c1692f16475d0ed3ff30b0fa02d38f936e190.png";

const iconGoal = "http://localhost:3845/assets/3575cd75776854e88f3185a68020570bf8596f84.svg";
const iconCalendarLight = "http://localhost:3845/assets/ca4d8cd2ded059469d88579ca658d5e0d829d920.svg";
const iconCalendarDark = "http://localhost:3845/assets/5edbe3f7ad08e5e6812cff273567747ef8a977f5.svg";
const iconTimer = "http://localhost:3845/assets/7f60495e85a2358edc3201057a446ef4aae1ada7.svg";
const iconDumbbell = "http://localhost:3845/assets/b516259f97008cadf86c03f862af8693a03c5ed6.svg";
const iconZap = "http://localhost:3845/assets/93540bbdab00d3c3d8e619cc9b6f5b8120eecc84.svg";
const iconHouse = "http://localhost:3845/assets/82784f9ff0cba019990316f34f58d25bf6e12f59.svg";
const iconCalendarToolbar = "http://localhost:3845/assets/19a0b32c60f9206c2242f3f926c4be06df71c121.svg";
const iconSparkles = "http://localhost:3845/assets/a77ecd016e6100c69b55a11946807ca01d05623e.svg";
const iconChart = "http://localhost:3845/assets/99b5b75be1b0d0aa1fce570d6472738f3743c2a6.svg";
const iconUser = "http://localhost:3845/assets/ac86bb4daed87ee0ffa76850fac9bb8ac6275364.svg";

type WorkoutCardProps = {
  day: string;
  title: string;
  image: string;
};

function WorkoutCard({ day, title, image }: WorkoutCardProps) {
  return (
    <article className="relative flex h-[200px] w-full flex-col justify-between overflow-hidden rounded-[12px] p-[20px]">
      <img alt="" src={image} className="absolute inset-0 h-full w-full object-cover" />
      <div className="relative z-10 inline-flex w-fit items-center justify-center gap-[4px] rounded-[99px] bg-[rgba(255,255,255,0.16)] px-[10px] py-[5px] backdrop-blur-[4px]">
        <img alt="" src={iconCalendarLight} className="h-[14px] w-[14px]" />
        <span className={`text-[12px] leading-none font-semibold uppercase text-white ${interTight.className}`}>
          {day}
        </span>
      </div>

      <div className="relative z-10 flex flex-col gap-[8px]">
        <h2 className={`text-[24px] leading-[1.05] font-semibold text-white ${interTight.className}`}>{title}</h2>
        <div className="flex items-start gap-[8px]">
          <div className="flex items-center justify-center gap-[4px]">
            <img alt="" src={iconTimer} className="h-[14px] w-[14px]" />
            <span className={`text-[12px] leading-[1.4] text-[rgba(255,255,255,0.7)] ${interTight.className}`}>
              45min
            </span>
          </div>
          <div className="flex items-center justify-center gap-[4px]">
            <img alt="" src={iconDumbbell} className="h-[14px] w-[14px]" />
            <span className={`text-[12px] leading-[1.4] text-[rgba(255,255,255,0.7)] ${interTight.className}`}>
              4 exercícios
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

type RestCardProps = {
  day: string;
};

function RestCard({ day }: RestCardProps) {
  return (
    <article className="flex h-[110px] w-full flex-col justify-between rounded-[12px] bg-[#f1f1f1] p-[20px]">
      <div className="inline-flex w-fit items-center justify-center gap-[4px] rounded-[99px] bg-[rgba(0,0,0,0.08)] px-[10px] py-[5px] backdrop-blur-[4px]">
        <img alt="" src={iconCalendarDark} className="h-[14px] w-[14px]" />
        <span className={`text-[12px] leading-none font-semibold uppercase text-black ${interTight.className}`}>{day}</span>
      </div>
      <div className="flex items-center gap-[8px]">
        <img alt="" src={iconZap} className="h-[20px] w-[20px]" />
        <h2 className={`text-[24px] leading-[1.05] font-semibold text-black ${interTight.className}`}>Descanso</h2>
      </div>
    </article>
  );
}

export default function WorkputPlanPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-white">
      <div className="relative flex w-full max-w-[390px] flex-col bg-white">
        <header className="relative flex h-[296px] w-full flex-col justify-between overflow-clip rounded-b-[20px] px-[20px] pt-[20px] pb-[40px]">
          <img alt="" src={imgBanner} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 rounded-b-[20px] bg-[linear-gradient(238.089deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.8)_100%)]" />

          <p className={`relative z-10 text-[22px] leading-[1.15] uppercase text-white ${anton.className}`}>FIT.AI</p>

          <div className="relative z-10 flex items-end justify-between">
            <div className="flex flex-col items-start gap-[12px]">
              <div className="inline-flex items-center justify-center gap-[4px] rounded-[99px] bg-[#2b54ff] px-[10px] py-[5px]">
                <img alt="" src={iconGoal} className="h-[16px] w-[16px]" />
                <span className={`text-[12px] leading-none font-semibold uppercase text-white ${interTight.className}`}>
                  HIPERTROFIA &amp; FORÇA
                </span>
              </div>
              <h1 className={`text-[24px] leading-[1.05] font-semibold text-white ${interTight.className}`}>Plano de Treino</h1>
            </div>

            <div className="h-[48px] w-[48px]" />
          </div>
        </header>

        <section className="flex w-full flex-col items-center justify-center gap-[12px] rounded-tr-[8px] p-[20px]">
          <WorkoutCard day="SEGUNDA" title="Inferiores" image={imgMonday} />
          <WorkoutCard day="TERÇA" title="Superiores" image={imgTuesday} />
          <RestCard day="QUARTA" />
          <WorkoutCard day="QUINTA" title="Inferiores" image={imgThursday} />
          <WorkoutCard day="SEXTA" title="Superiores" image={imgFriday} />
          <RestCard day="SÁBADO" />
          <RestCard day="DOMINGO" />
        </section>

        <nav className="flex w-full items-center justify-center gap-[24px] rounded-t-[20px] border border-solid border-[#f1f1f1] bg-white px-[24px] py-[16px]">
          <div className="flex items-center p-[12px]">
            <img alt="" src={iconHouse} className="h-[24px] w-[24px]" />
          </div>
          <div className="flex items-center p-[12px]">
            <img alt="" src={iconCalendarToolbar} className="h-[24px] w-[24px]" />
          </div>
          <div className="flex items-center justify-center rounded-full bg-[#2b54ff] p-[16px]">
            <img alt="" src={iconSparkles} className="h-[24px] w-[24px]" />
          </div>
          <div className="flex items-center p-[12px]">
            <img alt="" src={iconChart} className="h-[24px] w-[24px]" />
          </div>
          <div className="flex items-center p-[12px]">
            <img alt="" src={iconUser} className="h-[24px] w-[24px]" />
          </div>
        </nav>
      </div>
    </main>
  );
}
