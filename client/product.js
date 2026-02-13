//상품등록
const please = (e) => {
  e.preventDefault();
  const SNumb = document.querySelector("#SNumb").value;
  const PN = document.querySelector("#PN").value;
  const PRICE = document.querySelector("#PRICE").value;
  const KCAL = document.querySelector("#KCAL").value;
  const DOM = document.querySelector("#DOM").value;
  const PD = document.querySelector("#PD").value;
  const MF = document.querySelector("#MF").value;
  const KIND = document.querySelector("#KIND").value;
  if (!SNumb || !PN || !PRICE || !KCAL || !DOM || !PD || !MF) {
    alert("값을 입력하세요");
    return;
  }

  fetch("http://192.168.0.41:3000/S_PRODUCT_insert", {
    method: "post",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      SPRODUCT_NO: SNumb,
      SPRODUCT_NAME: PN,
      SPRODUCT_PRICE: PRICE,
      KCAL,
      EDATE: DOM,
      SCONTENT: PD,
      MF,
      KIND,
    }),
  })
    .then((resp) => resp.json())
    .then((data) => {
      console.log(data);
      if (data.retCode === "OK") {
        alert("상품 등록 성공!");
      } else {
        alert("등록 실패😭");
      }
    })
    .catch((err) => console.error("전송 에러:", err));
};

document.querySelector("#product").addEventListener("submit", please);
