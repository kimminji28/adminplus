fetch(`http://192.168.0.41:3000/S_PRODUCT/ALL/1`)
  .then((resp) => resp.json())
  .then((data) => {
    const slist = document.querySelector("#sdelete > ul");
    slist.innerHTML = "";

    data.forEach((sdelete) => {
      const nack = `<li data-sno="${sdelete.SPRODUCT_NO}">
            <img src="img/${sdelete.SPRODUCT_NAME}.jpg" alt="${sdelete.SPRODUCT_NAME}" />
            <p>${sdelete.SPRODUCT_NAME}</p>
            <button type="button" class="sbtn">삭제</button>
          </li>`;

      slist.insertAdjacentHTML("beforeend", nack);
    });
    document.querySelectorAll(".sbtn").forEach((sdelete) => {
      sdelete.addEventListener("click", removesproduct);
    });
  })
  .catch((err) => console.log(err));

//삭제
const removesproduct = (e) => {
  const liElement = e.target.closest("li");
  const SNO = liElement.dataset.sno;

  console.log(liElement);

  if (!SNO) {
    console.error("상품 번호를 찾을 수 없습니다.");
    return;
  }

  if (!confirm("정말 삭제하시겠습니까?")) return;

  fetch(`http://192.168.0.41:3000/S_PRODUCT_delete/` + SNO, {
    method: "POST",
  })
    .then((resp) => {
      if (!resp.ok) throw new Error("서버 응답 에러");
      return resp.json();
    })
    .then((data) => {
      console.log(data);
      if (data.retCode == "OK") {
        e.target.closest("li");
        liElement.remove();
        console.log("삭제되었습니다.");
      } else {
        alert("처리중 예외 발생.");
      }
    })
    .catch((err) => {
      console.log(err);
    });
};
