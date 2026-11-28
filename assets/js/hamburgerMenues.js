document.addEventListener("touchstart", () => {}, { passive: true });

function menuHideToggle() {
    document.getElementById("menuToggleBtn").classList.toggle("is-active")
    document.getElementById("hamburgerMenues").classList.toggle("is-active")

}
let accountID = users[currentUserID]["id"]
let accountName = users[currentUserID]["ja_name_second"] + users[currentUserID]["ja_name_top"]

const headerItems = `
<div>
    <div class="accountDisplayTip" onclick="goToLink('/public/keiba/mypage/')">
        <img class="accDisFavTip" src="/public/keiba/accounts/userData/icon/${accountID}.jpeg" alt="accountID:${accountID}のアイコン画像">
        <h3>${accountName}</h3>
    </div>
    <h2>メニュー</h2>
    <button class="aMenuLink" onclick="history.back()">前のページに戻る</button>
    <br>
    <button class="aMenuLink" onclick="goToLink('/public/keiba')">競馬総合ホーム</button>
    <br>
    <button class="aMenuLink" onclick="goToLink('/public/keiba/keiso-taisaku/')">競馬総合テスト対策</button>
    <br>
    <button class="aMenuLink" onclick="goToLink('/public/keiba/bakenGenerator/')">馬券ジェネレーター</button>
    <br>
    <button class="aMenuLink" onclick="goToLink('/public/keiba/accounts/assignment.html')">権限制御</button>

    <!--br>
    <button class="aMenuLink" onclick="goToLink('/public/keiba/accounts/assignment.html')">権限制御</button>
    <br>
    <button class="aMenuLink" onclick="goToLink('/public/keiba/accounts/assignment.html')">権限制御</button>
    <br>
    <button class="aMenuLink" onclick="goToLink('/public/keiba/accounts/assignment.html')">権限制御</button-->
    
</div>
`

const hbm = document.getElementById('hamburgerMenues')
if(hbm) {
    hbm.innerHTML = headerItems
}


const hamburgerMenues_js = 1