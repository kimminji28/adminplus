const express = require("express");
const app = express();
const { getConnection } = require("./db");
const cors = require("cors");
const oracledb = require("oracledb");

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
    { outFormat: oracledb.OUT_FORMAT_OBJECT },
  );

  const json = JSON.stringify(rows);
  res.json(rows);
});

//글삭제
app.post("/S_PRODUCT_delete/:SNO", async (req, res) => {
  console.log(req.params.SNO);
  const conn = await getConnection();
  const result = await conn.execute(
    `DELETE FROM S_PRODUCT WHERE SPRODUCT_NO = :SNO`,
    { SNO: req.params.SNO },
    { autoCommit: true },
  );
  //정상삭제되면 ok , 삭제못하면 NG
  if (result.rowsAffected > 0) {
    res.json({ retCode: "OK" });
  } else {
    res.json({ retCode: "NG" });
  }
});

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
    KIND,
  } = req.body;

  const conn = await getConnection();
  const result = await conn.execute(
    `INSERT INTO S_PRODUCT (SPRODUCT_NO,
    SPRODUCT_NAME,
    SPRODUCT_PRICE,
    KCAL,
    EDATE,
    SCONTENT,
    MF,
    KIND)
      values (:SPRODUCT_NO,
      :SPRODUCT_NAME, :SPRODUCT_PRICE, :KCAL, :EDATE,
      :SCONTENT, :MF, :KIND)`,
    {
      SPRODUCT_NO,
      SPRODUCT_NAME,
      SPRODUCT_PRICE: SPRODUCT_PRICE,
      KCAL: KCAL,
      EDATE,
      SCONTENT,
      MF,
      KIND: KIND,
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
      KIND: KIND,
    });
  } else {
    res.json({ retCode: "NG" });
  }
});

app.listen(3000, "0.0.0.0", () => {
  console.log("http://localhost:3000");
});
