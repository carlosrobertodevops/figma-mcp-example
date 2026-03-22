import { Inter, Inter_Tight } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "600"],
});

const loginBackgroundImage =
  "http://localhost:3845/assets/773c1692f16475d0ed3ff30b0fa02d38f936e190.png";
const googleIcon =
  "http://localhost:3845/assets/1cc26c12b4045f81f991f104c951b56eb5f23208.svg";
const fitAiLogo =
  "http://localhost:3845/assets/a0cfa50665e5a5e588a79fb0b857a46d575c6c10.svg";

export default function LoginPage() {
  return (
    <main translate="no" className="relative min-h-screen w-full overflow-hidden bg-black">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 overflow-hidden">
          <img
            alt=""
            src={loginBackgroundImage}
            className="absolute left-[-115.84%] top-[-9.82%] h-full w-[354.25%] max-w-none"
          />
        </div>
      </div>

      <div className="absolute left-1/2 top-[48.15px] h-[38.407px] w-[84.625px] -translate-x-1/2">
        <img src={fitAiLogo} alt="FIT.AI" className="block size-full max-w-none" />
      </div>

      <section className="absolute bottom-[0.3px] left-1/2 flex w-full max-w-[402px] -translate-x-1/2 flex-col items-center gap-[60px] rounded-tl-[20px] rounded-tr-[20px] bg-[#2B54FF] px-5 pb-10 pt-12">
        <div className="flex w-full flex-col items-center gap-6">
          <h1
            className={`${interTight.className} w-full text-center text-[32px]/[1.05] font-semibold text-white`}
          >
            O app que vai transformar a forma como você treina.
          </h1>

          <div className="flex h-[38px] items-center justify-center gap-2 rounded-[100px] bg-white px-6 py-3">
            <img src={googleIcon} alt="Google" className="size-4" />
            <span className={`${inter.className} text-[14px]/none font-semibold text-black`}>
              Fazer login com Google
            </span>
          </div>
        </div>

        <p
          className={`${interTight.className} whitespace-nowrap text-[12px]/[1.4] font-normal text-[rgba(255,255,255,0.7)]`}
        >
          ©2026 Copyright FIT.AI. Todos os direitos reservados
        </p>
      </section>
    </main>
  );
}
