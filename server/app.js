const express = require("express");
const app = express();
const { getConnection } = require("./db");
const cors = require("cors");

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("OK");
});

//페이징
app.get("/S_PRODUCT/:category/:page", async (req, res) => {
  const page = Number(req.params.page) || 1;
  const category = req.params.category;
  console.log(page);

  const conn = await getConnection();
  const { rows } = await conn.execute(
    `SELECT * FROM S_PRODUCT 
     WHERE kind = decode(:category, 'ALL', kind, :category)
     ORDER BY SPRODUCT_NO`,
    { category },
  );
  console.log(rows);

  const json = JSON.stringify(rows);
  res.send(json);
});

//수정.
app.get(
  "/S_PRODUCT_update/:SPRODUCT_NO/:SPRODUCT_NAME/:SPRODUCT_PRICE/:KCAL/:EDATE/:REVIEW",
  async (req, res) => {
    console.log(req.params);
    const conn = await getConnection();
    const result = await conn.execute(
      `update S_PRODUCT
        set SPRODUCT_NAME = :SPRODUCT_NAME
            ,SPRODUCT_PRICE = :SPRODUCT_PRICE
            ,KCAL = :KCAL
            ,EDATE = :EDATE
            ,REVIEW = :REVIEW
     where SPRODUCT_NO = :SPRODUCT_NO`,
      {
        SPRODUCT_NO: req.params.SPRODUCT_NO,
        SPRODUCT_NAME: req.params.SPRODUCT_NAME,
        SPRODUCT_PRICE: req.params.SPRODUCT_PRICE,
        KCAL: req.params.KCAL,
        EDATE: req.params.EDATE,
        REVIEW: req.params.REVIEW,
      },
      { autoCommit: true },
    );
    if (result.rowsAffected) {
      res.json({ retCode: "OK" });
    } else {
      res.json({ retCode: "NG" });
    }
  },
);

//로그인
app.post("/S_LOGIN", async (req, res) => {
  const { LOGIN_ID, LOGIN_PW } = req.body;
  console.log(LOGIN_ID, LOGIN_PW);

  const conn = await getConnection();
  const result = await conn.execute(
    `SELECT * FROM S_LOGIN WHERE LOGIN_ID = :LOGIN_ID AND LOGIN_PW = :LOGIN_PW`,
    { LOGIN_ID: LOGIN_ID, LOGIN_PW: LOGIN_PW },
  );

  // //로그인되면 ok , 로그인안되면 NG
  if (result.rows.length > 0) {
    res.json({ retCode: "OK" });
    console.log("로그인 성공");
  } else {
    res.json({ retCode: "NG" });
    console.log("로그인 실패");
  }
});

//상품등록
app.post("/S_PRODUCT_insert", async (req, res) => {
  console.log(req.body);
  const {
    SPRODUCT_NO,
    SPRODUCT_NAME,
    SPRODUCT_PRICE,
    KCAL,
    EDATE,
    SCONTENT,
    MF,
  } = req.body;

  const conn = await getConnection();
  const result = await conn.execute(
    `insert into S_PRODUCT (SPRODUCT_NO,
    SPRODUCT_NAME,
    SPRODUCT_PRICE,
    KCAL,
    EDATE,
    SCONTENT,
    MF)
      values (:SPRODUCT_NO,
      :SPRODUCT_NAME, :SPRODUCT_PRICE, :KCAL, :EDATE,
      :SCONTENT, :MF)`,
    {
      SPRODUCT_NO,
      SPRODUCT_NAME,
      SPRODUCT_PRICE: SPRODUCT_PRICE,
      KCAL: KCAL,
      EDATE,
      SCONTENT,
      MF,
    },
    { autoCommit: true },
  );

  // //정상삭제되면 ok , 삭제못하면 NG
  if (result.rowsAffected > 0) {
    res.json({
      retCode: "OK",
      SPRODUCT_NO,
      SPRODUCT_NAME: SPRODUCT_NAME,
      SPRODUCT_PRICE: SPRODUCT_PRICE,
      KCAL: KCAL,
      EDATE: EDATE,
      SCONTENT: SCONTENT,
      MF: MF,
    });
  } else {
    res.json({ retCode: "NG" });
  }
});

app.listen(3000, () => {
  console.log("http://localhost:3000");
});
