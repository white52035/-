const directions = [
  {
    title: "01　文化適切性與施測可行性",
    question: "長者能否理解指令，並在合理的提示下完成圖片描述？",
    method: "在一個有穩定合作條件的部落或方言場域，與協作者共同設計圖片並試測。記錄題材熟悉度、指令理解、完成率、提示次數，以及圖片、詞語與指令的修訂理由。",
    next: "直接回答博論 RQ1，產出圖片、標準指令及施測手冊。可先投國內語言學、原住民族研究或聽語相關研討會。",
  },
  {
    title: "02　敘事資訊單位的評分一致性",
    question: "兩位熟悉阿美語的評分者，是否會把同一段敘事判為傳達了相同資訊？",
    method: "使用取得研究同意的語料，定義有效資訊單位，列出同義及方言表達、語碼轉換與提示後回答的編碼規則。由兩位評分者獨立試編，報告一致性、分歧與修訂過程。",
    next: "支撐博論 RQ2 的評分一致性，形成可重複使用的編碼手冊。適合臨床語言學或語言評估研討會，也可發展為方法型短篇。若已有可依法依同意範圍使用的語料，可優先考慮。",
  },
  {
    title: "03　短期重測與個人內波動",
    question: "同一位長者在相近條件下重測，敘事指標通常會波動多少？",
    method: "待材料及規則穩定後，安排同一人兩次施測。記錄題本、間隔、提示、聽視力、輔具和施測條件，呈現資訊單位總數、時長及每分鐘比率的成對差異與不確定性。",
    next: "支撐博論 RQ2 的重測穩定性，為 RQ4 縱向追蹤提供初步參照。適合高齡語言或臨床語言學研討會。臨床分組與診斷效度另需相應資料驗證。",
  },
];

export default function PilotPublication({ onNavigate }: { onNavigate: (tab: string) => void }) {
  return (
    <section className="amis-hub" aria-labelledby="pilot-publication-title">
      <header className="amis-hub-hero">
        <div><h2 id="pilot-publication-title">期刊/研討會</h2></div>
        <div className="amis-thesis">
          <small>前導研究暫定題目</small>
          <p>阿美語高齡者圖片描述任務的共同設計與施測可行性：以 Cookie Theft 任務為參照的前導研究</p>
        </div>
      </header>
      <section className="amis-folder-section">
        <header><div><h3>三個前導發表方向</h3></div></header>
        {directions.map(({ title, question, method, next }, index) => (
          <details className="reference-structure" key={title} open={index === 0}>
            <summary>{title}</summary>
            <p><strong>{question}</strong></p><p>{method}</p><p>{next}</p>
          </details>
        ))}
      </section>
      <section className="amis-folder-section">
        <header><div><h3>如何從 Cookie Theft 開始</h3></div></header>
        <p>借鏡偷餅乾圖的單圖描述方式，以多個人物、可辨識的動作與可串連的事件引出口語樣本。Berube 等人的更新版提供依回饋修圖並分析內容單位的先例。 <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6437702/">Berube 等人（2019）↗</a></p>
        <ol>
          <li><strong>共同設計原創情境圖。</strong> 可從在家準備食物或親友整理物品發想，由族語協作者與長者確認題材。記錄看不清楚的物件、可有不同理解的動作及常用方言說法，保留修圖前後的版本和理由。</li>
          <li><strong>試測指令與提示。</strong> 與協作者確認阿美語指令，例如「請用你平常說話的方式，告訴我這張圖裡發生了什麼事」。事先約定何時提示，分開記錄自發描述和提示後回答。另記錄聽力、視力、輔具使用、施測條件和日常社會參與。</li>
          <li><strong>試編有效資訊單位。</strong> 例如把圖中清楚可見的「水從容器溢出」定為一個事件單位，列出等值說法。請兩位評分者獨立試編，再用分歧例子修訂規則。</li>
        </ol>
        <details className="reference-structure">
          <summary>第二階段｜原版與在地圖比較</summary>
          <p>先確認原圖使用權與研究倫理安排，再由同一位長者完成兩張圖，平衡施測順序。逐圖比較熟悉度、完成率與提示需求，各自建立資訊單位清單。圖像複雜度、事件數及施測順序也會影響總分，解讀時須一併考量。 <a href="https://pubmed.ncbi.nlm.nih.gov/36594105/">跨圖片任務比較研究 ↗</a></p>
        </details>
      </section>
      <section className="amis-folder-section">
        <header><div><h3>第一篇的投稿安排</h3></div></header>
        <p>以文化適切性與施測可行性為主，小規模試編作輔助結果。先準備原創草圖、初版指令與回饋紀錄表，和部落協作者進行看圖會議。可先以國內研討會報告修訂過程，再依證據完整度發展成國內或國際期刊短篇。</p>
        <p>在地化試測可參考 <a href="https://hdl.handle.net/11296/vs275u">朱基福的阿美語失語症評估研究</a>。敘事任務與候選指標可對照 <a href="https://doi.org/10.3390/bs16030345">Espinoza 與 Martella（2026）</a>。</p>
        <button type="button" onClick={() => onNavigate("dissertation")}>前往博士論文章節</button>
      </section>
    </section>
  );
}
