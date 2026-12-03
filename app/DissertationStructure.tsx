import AmisStudyQuestions from "./AmisStudyQuestions";

const journalSections = [
  [
    "1. Introduction｜緒論",
    "說明為何以語言標記辨識早期認知衰退，並提出研究目的與假設。",
    []
  ],
  [
    "2. Method｜方法",
    "交代質性系統性回顧、PRISMA、PROSPERO、檢索範圍及納入／排除條件。原文第 3.1 節另報告篩選結果、PICOS 資料整理及品質評估。",
    []
  ],
  [
    "3. Results｜結果",
    "",
    [
      "3.1 Study Characteristics｜納入研究的特徵",
      "3.2 Language Markers｜語言標記",
      "3.3 Language Assessment｜語言評估"
    ]
  ],
  [
    "4. Discussion｜討論",
    "",
    [
      "4.1 Language Markers for Cognitive Decline｜認知衰退的語言標記",
      "4.2 Syntactic and Structural Characteristics｜句法與結構特徵",
      "4.3 Acoustic Characteristics｜聲學特徵",
      "4.4 Disfluencies and Pauses｜不流暢現象與停頓",
      "4.5 Semantic and Lexical Features｜語意與詞彙特徵",
      "4.6 Evaluation of Language Markers｜語言標記的評估",
      "4.7 Automated Techniques｜自動化分析技術"
    ]
  ],
  [
    "5. Conclusions｜結論",
    "",
    [
      "5.1 Future Directions｜未來研究方向",
      "5.2 Limitations｜研究限制"
    ]
  ]
];

const backMatter = [
  "Supplementary Materials｜補充材料（S1 檢索來源與搜尋式、S2 納入研究重點、S3 量化研究品質評分）",
  "Author Contributions｜作者貢獻",
  "Funding｜資助聲明",
  "Institutional Review Board Statement｜研究倫理審查聲明",
  "Informed Consent Statement｜知情同意聲明",
  "Data Availability Statement｜資料可用性聲明",
  "Acknowledgments｜致謝",
  "Conflicts of Interest｜利益衝突聲明",
  "References｜參考文獻"
];

const thesisChapters = [
  [
    "第一章　緒論",
    "研究背景、研究問題、目的、範圍與發展在地敘事任務的必要性。"
  ],
  [
    "第二章　文獻探討",
    "整理阿美語使用與世代變異、文化適切評估、多語高齡者候選語言指標及既有阿美語認知研究，導出研究缺口。"
  ],
  [
    "第三章　研究方法",
    "交代部落共同設計、招募、材料、施測與重測、轉寫與評分、統計方法、倫理及錄音資料治理。"
  ],
  [
    "第四章　研究結果",
    "依研究問題呈現任務可行性、評分者一致性、重測波動，以及語言生命史和敘事表現的探索性關聯。"
  ],
  [
    "第五章　討論",
    "解釋結果、比較既有研究，討論方言、語言使用、聽力與任務條件的影響及研究限制。"
  ],
  [
    "第六章　結論與建議",
    "逐題回應研究問題，總結敘事任務與評分規則，提出後續臨床分組及縱向驗證方向。"
  ]
];

export default function DissertationStructure() {
  return (
    <section className="amis-hub" aria-labelledby="dissertation-title">
      <header className="amis-hub-hero">
        <div><h2 id="dissertation-title">博士論文章節</h2></div>
        <div className="amis-thesis"><small>期刊原文與博士論文對照</small><p>Espinoza 與 Martella（2026）是一篇系統性回顧期刊論文，採用 IMRaD（緒論、方法、結果、討論）與獨立結論。這個順序可作為博士論文的骨架，前置頁面及章節細目依所屬系所規範安排。可借鏡的是如何交代檢索、篩選、品質評估、結果綜合與限制。</p></div>
      </header>
      <section className="amis-folder-section">
        <header><div><h3>期刊原文完整章節</h3></div><p>正文前依序呈現題名、作者及機構、摘要與關鍵詞。摘要交代背景、目的、方法、結果與結論。</p></header>
        <div className="amis-folder-grid">
          {journalSections.map(([title, description, items]) => (
            <article key={String(title)}>
              <h4>{title}</h4>
              {description && <p>{description}</p>}
              {Array.isArray(items) && items.length > 0 && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </article>
          ))}
          <article><h4>正文後的資料與聲明</h4><ol>{backMatter.map((item) => <li key={item}>{item}</li>)}</ol></article>
        </div>
        <p><a href="https://doi.org/10.3390/bs16030345" target="_blank" rel="noreferrer">開啟 Espinoza 與 Martella（2026）期刊原文 ↗</a></p>
      </section>
      <section className="amis-folder-section">
        <header><div><h3>阿美語高齡敘事研究的博士論文</h3></div></header>
        <div className="research-question">
          <small>暫定論文題目</small>
          <p>《阿美語高齡者文化適切敘事任務的建置與初步測量驗證：語言生命史與個人變化的觀點》</p>
        </div>
        <p>若研究納入足以觀察個人內變化的縱向追蹤，可保留完整副標。若先導研究只有短期重測，建議以「阿美語高齡者文化適切敘事任務的建置與初步測量驗證」為暫定題目，並在方法與結果中交代重測穩定性。</p>
        <h4>研究問題</h4>
        <AmisStudyQuestions />
        <h4>六章構想</h4>
        <div className="amis-folder-grid">
          {thesisChapters.map(([title, description]) => <article key={title}><h4>{title}</h4><p>{description}</p></article>)}
        </div>
      </section>
      <aside className="amis-next-note">
        <b>章節編排原則</b>
        <p><strong>第二章導出研究問題，第三章說明每一題如何回答，第四章依同一順序呈現結果，第五章再逐題解釋證據與限制。</strong> 如此可讓平台的四個核心方向，落到博士論文中可追溯的研究設計。</p>
      </aside>
    </section>
  );
}
