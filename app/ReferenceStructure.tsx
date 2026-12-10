import AmisPicos from "./AmisPicos";
import { thesisAnalyses } from "./thesisAnalyses";

type Props = {
  source: string;
  kind?: keyof typeof foreignNotes;
  thesis?: { title: string; topic: string };
};

const readingPrompts = [
  ["I · 緒論", "研究問題、理論背景與文獻缺口為何？"],
  ["M · 方法", "研究對象、資料來源、測量工具及分析方法為何？"],
  ["R · 結果", "哪些發現回答研究問題？原文的表格與圖提供哪些證據？"],
  ["D · 討論", "作者如何解釋結果？有哪些限制與可轉用的研究方向？"],
];

const reviewNotes = [
  ["I · 緒論（原文第 1–3 頁）", "作者提出三個問題：哪些語言特徵較能區分認知健康者與認知衰退者？哪些特徵有助於預測由認知健康到輕度認知障礙（MCI）、再到失智症的變化？哪些評估任務較能捕捉這些特徵？"],
  ["M · 方法（原文第 3 頁）", "依 PRISMA 進行質性系統性回顧，納入 2014–2025 年的原始研究，受試者為 45 歲以上成人，涵蓋認知健康、主觀認知衰退、MCI 與失智症。檢索取得 918 筆，納入 109 篇。作者以 PICOS 整理研究資料，並用 Kmet 等人的工具評估方法品質。PROSPERO 編號 CRD42023490321。"],
  ["R · 結果（原文第 3–5 頁）", "44 篇著重句法及話語結構，21 篇報告聲學參數，15 篇著重不流暢現象，10 篇著重詞彙與語意。72 篇採敘事任務，其中 40 篇使用圖片描述，33 篇使用個人或自傳式敘事。另有 23 篇採語詞流暢度任務，27 篇使用自動化分析。篇數反映文獻分布，任務可重疊。"],
  ["D · 討論與限制（原文第 5–10 頁）", "作者指出整體敘事連貫、話語組織及離題資訊是值得追蹤的候選指標。半結構或自由敘事可同時取得詞彙、語法與聲學資訊。納入研究有 106 篇聚焦阿茲海默症相關衰退，參與者以英語使用者為主，作者也指出可能有出版偏差，並建議未來納入雙語、社會文化與識字背景。"],
];


const foreignNotes = {
  review: reviewNotes,
  ppa: [
    ["I · 緒論", "比較原發性進行性失語症（PPA）與阿茲海默症（AD）的認知及語言表現。"],
    ["M · 方法", "比較 10 名 PPA、9 名 AD 及 15 名神經典型成人，結合認知、語言與連貫話語評估。"],
    ["R · 結果", "自然敘事、句子重複與語音錯誤提供跨任務的候選鑑別線索。"],
    ["D · 討論", "可將多項任務合併解讀，並在較大樣本與不同語言背景中檢驗這些線索。"],
  ],
  bier: [
    ["I · 緒論", "比較五種學習方法對早期 AD 患者學習臉孔與姓名配對的效果及可能機制。"],
    ["M · 方法", "15 名早期 AD 參與者與 15 名配對控制者，分別接受間隔提取、消失線索、無錯學習與兩種試誤法。每種方法練習五組配對，再測自由回憶、線索回憶與再認。"],
    ["R · 結果", "早期 AD 組可透過五種方法學習配對。研究未檢出患者在五種方法間的顯著表現差異。"],
    ["D · 討論", "可借鏡其回憶與再認的分項評估。應用於阿美語情境時，可與在地協作者設計文化與語言適切的配對材料，再檢驗成效。"],
  ],
  ball: [
    ["I · 核心問題", "如何用語言學分析描述溝通障礙，以及理解不同語言和社會情境中的臨床表現？"],
    ["M · 內容架構", "編著手冊分為語用、話語與社會語言學，句法與語意，以及語音與音韻三部分。"],
    ["R · 知識整理", "提供從互動與話語、語法與詞義，到構音、聲學和音韻的多層次臨床分析框架。"],
    ["D · 研究應用", "可據此規劃阿美語自然話語的分層標註，並把方言、多語生命史及互動情境納入臨床解讀。"],
  ],
  poole: [
    ["I · 核心問題", "語言如何構成、運作並隨地域、社群及歷史而變異？"],
    ["M · 內容架構", "12 章涵蓋詞彙、語意、語音、音韻、構詞、句法、區域與社會變異、歷史語言學及書寫系統。"],
    ["R · 知識整理", "建立分析語言形式、意義與使用情境的基礎術語，並介紹語言變異與變遷。"],
    ["D · 研究應用", "可用於設計阿美語語料標註層級，並依語音、詞彙及句法特徵描述方言與世代差異。"],
  ],
};

export default function ReferenceStructure({ source, kind, thesis }: Props) {
  const isBook = kind === "ball" || kind === "poole";
  const verified = thesis ? thesisAnalyses[new URL(source).pathname.split("/").pop() ?? ""] : undefined;
  const rows = verified
    ? readingPrompts.map(([heading], index) => [heading, verified.sections[index]])
    : kind ? foreignNotes[kind] : thesis ? [
      ["I · 題名所示焦點", `〈${thesis.title}〉，屬「${thesis.topic}」主題。`],
      ["M · 研究方法", "待核對原摘要或全文的資料來源、研究對象與分析程序。"],
      ["R · 研究結果", "待核對作者報告的主要發現及其證據。"],
      ["D · 研究連結", `可從「${thesis.topic}」評估此篇與阿美族高齡語言研究的關聯，待取得原文後確認適用範圍。`],
    ] : readingPrompts;

  return (
    <details className="reference-structure">
      <summary style={kind === "review" ? { background: "var(--ink)", color: "var(--cream)" } : undefined}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
        {kind === "review" ? "IMRaD 結構分析｜2026 期刊原文" : "IMRaD 結構分析"}
      </summary>
          <p>{verified ? "已核對校方摘要｜四段分析" : thesis ? "題名導讀｜摘要與全文內容待核對" : isBook ? "專書導讀｜依全書架構作 IMRaD 對照。" : kind === "review" ? "系統性回顧｜依期刊原文整理，附原文頁碼" : kind ? "期刊論文｜四段分析摘要" : "待逐篇核對｜以下為原文閱讀提示"}</p>
          <dl>
            {rows.map(([heading, body]) => (
              <div key={heading}><dt>{heading}</dt><dd>{body}</dd></div>
            ))}
          </dl>
          {kind === "review" && (
            <>
              <section aria-label="第13週課堂補充">
                <h4>第 13 週課堂補充｜早期語言標記</h4>
                <dl>
                  <div><dt>回顧方法（第 3–12 頁）</dt><dd>用 PRISMA 流程圖追蹤檢索、篩選與納入，再用 PICOS 對照各研究的對象、評估、比較基準、結果指標與設計。</dd></div>
                  <div><dt>指標與工具（第 15–16 頁）</dt><dd>從句法、停頓與語速、詞彙多樣性、語篇連貫性整理候選指標。先建立阿美語人工標註基準，再比較聲學與文字處理工具的適用性。</dd></div>
                </dl>
              </section>
              <AmisPicos />
              <p>延伸閱讀：簡報第 14 頁比較圖片描述、語句複誦、語意流暢度與數位語音蒐集，第 16 頁介紹聲學與語言特徵擷取工具，第 17 頁整理 AD、svPPA、nfvPPA 與 LATE-NC 的語言表現線索。第 14–17 頁也包含延伸案例及工具，引用個別結果時請追溯原始研究。</p>
            </>
          )}
          {kind === "ppa" && <p><a href="#ppa-paper-title">查看這篇論文的完整 IMRaD 解析 ↓</a></p>}
      <a href={source} target="_blank" rel="noreferrer">開啟原文或文獻紀錄 ↗</a>
      {verified && <p><a href={verified.source} target="_blank" rel="noreferrer">查看校方摘要 ↗</a></p>}
    </details>
  );
}
