/*---- DOM参照 ---------------------------*/
const aNumEl = document.getElementById('a'); // 項目A
const bNumEl = document.getElementById('b'); // 項目B
const btnEl = document.getElementById('btn'); // 計算ボタン
const totalEl = document.getElementById('total'); // 合計


/*---- ABの数値化後の掛け算 ---------------------------*/
const calcTotalFunc = () => {
  const abProductValue = Number(aNumEl.value || 0) * Number(bNumEl.value || 0);
  totalEl.textContent = abProductValue;
};


/*---- クリックイベント ---------------------------*/
btnEl.addEventListener('click', () => {
  calcTotalFunc();
});

/*
[核となる定数]
Core => 

[DOM要素]HTML要素そのもの（document.getElementById で取得）
aNumEl  => 項目A
bNumEl  => 項目B
btnEl   => 計算ボタン
totalEl => 合計

[処理の途中でだけ使う定数]
abProductValue => ABを数値化した合計

[自分で定義した関数]
calcTotalFunc => 合計を「計算する」関数
*/
