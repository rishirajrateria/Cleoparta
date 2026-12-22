import { RawSvg } from "./raw";
import { Cat } from "./cats";

const spot = (left: string, bottom: string, width: number, extra = "") => ({ className: `spot play ${extra}`, style: { left, bottom, width } });

/** The welcome scene: Toronto's skyline, with pyramids, run by cats. */
export function HeroScene() {
  return (
    <div className="scene" aria-hidden="true">
      <RawSvg className="skyline" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" art={<>
        <circle className="sun" cx="1010" cy="150" r="92" fill="#ffdf73" />
        <g fill="#fff" opacity=".85"><path className="cloud" d="M120 120q4-34 38-30 18-34 54-14 34-8 38 26 26 0 24 24H112q-16-4 8-6Z" /><path className="cloud" style={{ animationDuration: "40s" }} d="M1190 84q4-28 32-24 14-28 44-12 28-6 32 22 22 0 20 20h-134q-14-4 6-6Z" /></g>
        <g fill="#f58fb0">
          <path d="M470 340V236h54v-34h46v138ZM590 340V180l34-22 34 22v160ZM858 340V210h50v130ZM924 340V170h48v170ZM988 340V246h70v94Z" />
          <path d="M812 340l7-200h10l7 200ZM820 140V34h8v106ZM796 140q28-32 56 0l-11 20h-34Z" />
          <path d="M664 340v-30q56-50 132 0v30Z" fill="#ec7ba1" />
        </g>
        <g fill="#ffd9e4"><path d="M482 252h12v12h-12zM502 252h12v12h-12zM482 280h12v12h-12zM536 220h10v14h-10zM552 220h10v14h-10zM606 200h12v14h-12zM630 200h12v14h-12zM606 232h12v14h-12zM860 228h12v12h-12zM882 228h12v12h-12zM860 256h12v12h-12zM936 190h10v14h-10zM952 190h10v14h-10zM936 222h10v14h-10zM1004 262h12v12h-12zM1030 262h12v12h-12z" /></g>
        <path d="M40 370L250 122l210 248Z" fill="#ffc83d" /><path d="M250 122l210 248H296Z" fill="#eda93a" />
        <path d="M1050 370l170-196 170 196Z" fill="#ffc83d" /><path d="M1220 174l170 196h-128Z" fill="#eda93a" />
        <path d="M205 176l45-54 45 54-22 10-22-10-24 10Z" fill="#fff0c2" />
        <g><path d="M1400 370c-8-60-2-100 12-140" fill="none" stroke="#a8653a" strokeWidth="12" strokeLinecap="round" /><path d="M1412 230c-40-24-66-6-76 18 26-10 50-12 76-18Zm0 0c-20-38-50-40-66-28 28 4 46 14 66 28Zm0 0c6-36 24-46 44-42-20 10-32 22-44 42Zm0 0c30-12 46 0 54 20-18-12-34-16-54-20Z" fill="#12b8a6" /></g>
      </>} />
      <div className="spot play hide-s" style={{ left: "15.2%", bottom: "70%", width: 92 }}><Cat pose="loaf" coat="siamese" delay={1.2} /></div>
      <div className="ground" />
      <div {...spot("3%", "22%", 170)}><Cat pose="sleep" coat="ginger" /></div>
      <div {...spot("22%", "24%", 104, "hide-s")}><Cat pose="sit" coat="tuxedo" delay={2} /></div>
      <div className="spot play queen" style={{ left: "43%", bottom: "14%", width: "clamp(170px, 19vw, 236px)", marginLeft: "calc(clamp(170px, 19vw, 236px) / -2.2)" }}><Cat pose="sit" coat="cream" queen delay={.6} /></div>
      <div {...spot("28%", "3%", 140, "hide-s")}><Cat pose="loaf" coat="calico" delay={3} /></div>
      <div {...spot("66%", "20%", 156, "hide-s")}><Cat pose="roll" coat="grey" /></div>
      <div {...spot("82%", "20%", 108)}><Cat pose="sit" coat="black" delay={1.4} /></div>
      <div {...spot("90%", "4%", 130, "hide-s")}><Cat pose="sleep" coat="white" delay={1} /></div>
      <div className="stroll play" style={{ bottom: "1%", "--w": "136px", "--t": "32s", "--d": "-9s", "--rest": "12vw" } as never}><Cat pose="walk" coat="brown" /></div>
      <div className="stroll play" style={{ bottom: "-1%", "--w": "84px", "--t": "26s", "--d": "-6s", "--rest": "4vw" } as never}><Cat pose="walk" coat="ginger" delay={.3} /></div>
      <div className="stroll rev play" style={{ bottom: "6%", "--w": "120px", "--t": "42s", "--d": "-11s", "--rest": "72vw" } as never}><Cat pose="walk" coat="calico" delay={.5} /></div>
    </div>
  );
}
