const amisPicos = [
  ["P · 研究對象（Population）", "初步以 65 歲以上、日常使用阿美語的長者為招募對象。記錄部落與方言、阿美語及其他語言的使用史、教育／識字經驗與聽力。認知分組依獨立專業評估界定，保留未能分類的狀態。"],
  ["I · 評估任務（Index assessment）", "與部落協作者共同設計文化熟悉的圖片描述及個人經驗敘事，輔以族語語意流暢度任務。記錄施測語言、提示與錄音條件，並由熟悉該方言的標註者核對轉寫與語碼轉換。"],
  ["C · 比較基準（Comparison）", "比較經獨立評估的認知未受損組與輕度認知障礙（MCI）組，盡量平衡年齡、教育、聽力和語言使用背景。縱向分析以同一位長者自己的基線為比較基準。"],
  ["O · 結果指標（Outcomes）", "擬以每分鐘有效資訊單位為主要結果，由在地協作者共同訂定編碼規則。次要結果可含停頓時長、語詞流暢度及敘事連貫性。呈現組間差異、個人內變化及不確定性，並檢查評分者一致性。"],
  ["S · 研究設計（Study design）", "先做小規模觀察性先導研究，檢查任務可行性、轉寫與評分一致性，再規劃縱向重測。每次測量保留受試者識別碼的關聯，記錄流失與缺測原因，並依部落共同約定的同意及資料治理原則保存錄音。"],
];

export default function AmisPicos() {
  return (
    <section className="reference-structure" aria-labelledby="amis-picos-heading">
      <h4 id="amis-picos-heading">阿美族高齡語言研究｜PICOS 應用構想</h4>
      <p>依 Week 13 簡報第 12 頁的 PICOS 架構提出觀察性研究草案。研究問題是：在考量方言、聽力與語言使用史後，阿美語敘事表現如何隨認知狀態及時間變化？</p>
      <dl>
        {amisPicos.map(([heading, body]) => (
          <div key={heading}><dt>{heading}</dt><dd>{body}</dd></div>
        ))}
      </dl>
    </section>
  );
}
