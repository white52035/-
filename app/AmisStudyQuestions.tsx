const studyQuestions = [
  { title: "文化與語言適切性", stage: "先導研究 · 對應 03", text: "與部落協作者共同設計的圖片描述與個人經驗敘事任務，其題材熟悉度、指令理解與完成率如何？" },
  { title: "評分一致性與重測穩定性", stage: "先導研究 · 對應 01、03", text: "資訊單位、敘事連貫性與停頓時長的評分者一致性如何？相近條件下，同一位長者的短期重測波動有多大？" },
  { title: "語言生命史與敘事表現", stage: "探索性分析 · 對應 01、02", text: "考量年齡、教育、聽力與方言後，阿美語使用頻率、使用場域與多語生命史如何與敘事表現相關？" },
  { title: "認知分組與縱向變化", stage: "後續研究 · 對應 01、02", text: "經獨立專業評估的認知未受損組與 MCI 組，敘事表現有何差異？同一人的追蹤變化是否超出先導研究估計的重測波動？" },
];

export default function AmisStudyQuestions() {
  return (
    <>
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
    </>
  );
}
