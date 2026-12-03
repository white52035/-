import AmisPicos from "./AmisPicos";

type Props = { onNavigate: (tab: string) => void };

const folders = [
  { no: "01", title: "核心命題與研究問題", meta: "研究主軸", tab: "research", text: "集中研究目的、核心假設、概念模型與研究缺口，作為所有資料的判斷基準。", items: ["正常老化、語言使用減少與病理退化的區辨", "阿美語 × 華語雙語生命史", "偏鄉高齡語言的文化公平評估"] },
  { no: "02", title: "章節理論與閱讀證據", meta: "書籍筆記", tab: "chapters", text: "把各章的社會語言學概念轉譯成可操作的阿美族研究變項與五分鐘口頭報告。", items: ["社會網絡與實踐社群", "多語、語碼轉換與語言權力", "臨床評估與語言差異"] },
  { no: "03", title: "臨床問題與社區實務", meta: "問題庫", tab: "qa", text: "整理正常老化、失智風險、健康常模、偏鄉轉介及文化活動等核心臨床問題。", items: ["正常老化 vs. 失智症", "無失智長者篩選", "社區預防與轉介閉環"] },
  { no: "04", title: "術語與評估工具", meta: "學習索引", tab: "glossary", text: "統一英文全名、縮寫、中文譯名與判讀限制；影片術語會同步收錄於此。", items: ["FTD、PPA、aphasia、ADRD", "MMSE、CDR、BNT", "語言文化適切性與常模限制"] },
  { no: "05", title: "文獻與研究缺口", meta: "證據庫", tab: "references", text: "集中期刊、博碩士論文、PPA／AD 研究與 APA 7 書目，追蹤哪些主張已有證據。", items: ["臺灣博碩士論文", "國際臨床研究", "阿美族與族語復振研究"] },
  { no: "06", title: "外部網站與影片", meta: "持續更新", tab: "videos", text: "收錄可追溯的專業網站與影音來源，整理核心重點、術語與研究轉譯。", items: ["ASHA Dementia Practice Portal", "FTD 與失語症影片", "來源、年份與適用限制"] },
];

const questions = [
  "高齡阿美族人的語言變化，哪些來自正常老化、語言轉移或使用頻率下降？",
  "哪些語言指標在控制教育、聽力、雙語背景與社會網絡後，仍能預測認知風險？",
  "如何建立具阿美語文化與語言適切性的語料、常模與轉介流程？",
  "母語與文化活動如何同時支持健康促進、自然觀察與早期風險辨識？",
];

const updates = [
  { date: "2026.12.03", title: "研究問題與推進次序重新檢視", detail: "以現有四個方向統整先導研究問題，對照在地語言變異、臨床評估及國際早期語言標記文獻，列出待驗證缺口。" },
  { date: "2026.10.24", title: "Q&A 圖片證據與研究缺口串接", detail: "逐張核對 Q1–Q5 共八張課程圖片，新增阿美族研究缺口、建議資料欄位與來源追蹤。" },
  { date: "2026.10.24", title: "影片—術語同步架構", detail: "新增相關影片資料夾，並將 FTD、aphasia、PPA、bvFTD 等詞彙同步至補充說明。" },
  { date: "2026.10.24", title: "術語學習 UX", detail: "補充說明新增搜尋、分類篩選、下拉定義與影片來源追蹤。" },
  { date: "2026.10.01", title: "ASHA 十區深入分析", detail: "完成 Dementia Practice Portal 十個區塊的臨床判讀與阿美族研究轉譯。" },
];

const studyQuestions = [
  { title: "文化與語言適切性", stage: "先導研究 · 對應 03", text: "與部落協作者共同設計的圖片描述與個人經驗敘事任務，其題材熟悉度、指令理解與完成率如何？" },
  { title: "評分一致性與重測穩定性", stage: "先導研究 · 對應 01、03", text: "資訊單位、敘事連貫性與停頓時長的評分者一致性如何？相近條件下，同一位長者的短期重測波動有多大？" },
  { title: "語言生命史與敘事表現", stage: "探索性分析 · 對應 01、02", text: "考量年齡、教育、聽力與方言後，阿美語使用頻率、使用場域與多語生命史如何與敘事表現相關？" },
  { title: "認知分組與縱向變化", stage: "後續研究 · 對應 01、02", text: "經獨立專業評估的認知未受損組與 MCI 組，敘事表現有何差異？同一人的追蹤變化是否超出先導研究估計的重測波動？" },
];

const qaGaps = [
  ["Q1", "語言變化的質與量", "建立阿美語正常老化、語言減少與病理退化的錯誤類型比較。"],
  ["Q2", "健康參照組污染", "驗證家屬無感、認知儲備及亞臨床狀態對阿美語常模的影響。"],
  ["Q3", "文化公平篩選", "檢驗現行量表切點在低教育、雙語與阿美語優勢長者中的適切性。"],
  ["Q4", "偏鄉轉介閉環", "建立語言訊號、在地複核、醫療轉介與臨床結果回饋流程。"],
  ["Q5", "母語活動成效", "評估阿美語文化活動對社會連結、敘事表現與認知健康的縱向效益。"],
];

export default function AmisResearchHub({ onNavigate }: Props) {
  return <section className="amis-hub">
    <header className="amis-hub-hero">
      <div><div className="section-kicker">MY RESEARCH CORE · LIVING FOLDER</div><h2>阿美族研究核心</h2></div>
      <div className="amis-thesis"><small>研究總命題</small><p>建立以阿美語生命史、社會網絡與自然語料為基礎的文化公平評估，區分正常老化、語言使用減少與神經認知疾病相關的語言變化。</p></div>
    </header>

    <div className="amis-dashboard">
      <section className="amis-question-panel">
        <header><small>CORE QUESTIONS</small><h3>四個核心研究問題</h3></header>
        <ol>{questions.map((question, index) => <li key={question}><span>{String(index + 1).padStart(2, "0")}</span><p>{question}</p></li>)}</ol>
      </section>
      <aside className="amis-principles">
        <small>判讀原則</small>
        <blockquote>「與標準不同」不等於錯誤；「低分」也不等於疾病。</blockquote>
        <div><b>個人縱向</b><span>優先比較同一人的變化</span></div>
        <div><b>多源證據</b><span>語料、功能、家屬與醫療共同判讀</span></div>
        <div><b>文化安全</b><span>由部落與族語協作者共同設計</span></div>
      </aside>
    </div>

    <section className="amis-folder-section" aria-labelledby="amis-study-questions">
      <header>
        <div><small>115.12.03 研究架構檢視</small><h3 id="amis-study-questions">主研究問題與可執行子問題</h3></div>
        <p>01–04 是整體方向。先由 03 建置語料及評估，再銜接 01、02 的語言變化與認知研究。04 延伸到社區應用。</p>
      </header>
      <div className="research-question">
        <small>主研究問題</small>
        <p>如何建置與初步驗證文化適切的阿美語敘事任務，以可靠地描述高齡阿美語使用者的敘事表現及其個人內變化？</p>
      </div>
      <div className="amis-folder-grid">
        {studyQuestions.map(({ title, stage, text }) => (
          <article key={title}>
            <div className="amis-folder-tab"><small>{stage}</small></div>
            <h4>{title}</h4><p>{text}</p>
          </article>
        ))}
      </div>
    </section>

    <AmisPicos />

    <section className="amis-gap-board" aria-labelledby="amis-study-evidence">
      <header><div><small>文獻脈絡與驗證次序</small><h3 id="amis-study-evidence">研究方向、可行性與缺口</h3></div></header>
      <div>
        <article><section><h4>在地語言背景</h4><p>從靜浦研究與語言活力研究取得世代、場域和使用頻率的線索。先在有穩定協作條件的場域試做敘事任務，再估計個人與任務間的變異。</p><a href="https://rc027.ndhu.edu.tw/p/406-1064-246857%2Cr6592.php?Lang=zh-tw">靜浦研究摘要 ↗</a></section></article>
        <article><section><h4>測量與臨床證據</h4><p>借鏡阿美語失語症工具的試測流程及 2026 年回顧的敘事指標。先保留資訊單位總數、敘事時長及每分鐘比率，確認評分一致性與重測穩定性，再銜接獨立臨床分組與縱向追蹤。</p><a href="https://doi.org/10.3390/bs16030345">2026 年系統性回顧 ↗</a></section></article>
        <article><section><h4>同題研究與缺口</h4><p>清華大學論文清單已列陳世偉（2024）的阿美語早期失智症偵測研究。待取得全文後，比對方言、語言生命史、文化熟悉度、重測與縱向驗證，以界定博士研究的貢獻。</p><a href="https://gitll.site.nthu.edu.tw/p/412-1137-65.php?Lang=zh-tw">清華大學歷屆論文 ↗</a></section></article>
        <article><section><h4>社區應用 · 對應 04</h4><p>母語故事活動可先記錄參與、可接受性與互動經驗。語言變化研究、認知風險辨識及轉介流程各有評估條件，錄音與研究使用須依參與者同意及部落共議規則。</p></section></article>
      </div>
    </section>
    <section className="amis-folder-section">
      <header><div><small>CONNECTED FOLDERS</small><h3>研究資料總目錄</h3></div><p>由此進入平台既有內容；每個資料夾都回到同一個阿美族研究主軸。</p></header>
      <div className="amis-folder-grid">{folders.map(folder => <article key={folder.no}>
        <div className="amis-folder-tab"><span>{folder.no}</span><small>{folder.meta}</small></div>
        <h4>{folder.title}</h4><p>{folder.text}</p>
        <ul>{folder.items.map(item => <li key={item}>{item}</li>)}</ul>
        <button onClick={() => onNavigate(folder.tab)}>開啟資料夾</button>
      </article>)}</div>
    </section>

    <section className="amis-gap-board">
      <header><div><small>Q&amp;A → RESEARCH GAPS</small><h3>課程問題衍生的研究缺口</h3></div><button onClick={() => onNavigate("qa")}>查看完整 Q&amp;A</button></header>
      <div>{qaGaps.map(gap => <article key={gap[0]}><span>{gap[0]}</span><section><h4>{gap[1]}</h4><p>{gap[2]}</p></section></article>)}</div>
    </section>

    <section className="amis-update-log">
      <header><small>UPDATE LOG</small><h3>陸續更新紀錄</h3><p>保留內容加入與方法調整的時間線，方便回顧研究如何形成。</p></header>
      <div>{updates.map(update => <article key={`${update.date}-${update.title}`}><time>{update.date}</time><section><h4>{update.title}</h4><p>{update.detail}</p></section></article>)}</div>
    </section>

    <aside className="amis-next-note"><b>新增知識時同步更新研究核心</b><p>每次整理新文獻、課程或研究資料時，先核對來源，再標記它對應的核心問題 01–04，以及新增、支持或修正的主張。若影響研究問題、PICOS、可行性或缺口，將相關段落與來源一起更新，並在更新紀錄留下日期與修訂理由。</p></aside>
  </section>;
}
