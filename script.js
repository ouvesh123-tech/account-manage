let accounts = [];

function createAccount() {
    let accNo = accNoInput.value;
    let name = nameInput.value;
    let balance = Number(balanceInput.value);
    let kyc = document.getElementById("kyc").checked;

    if (!accNo || !name || balance < 0) {
        show("Invalid account details");
        return;
    }

    accounts.push({ accNo, name, balance, kyc });
    show("Account created successfully");
    displayAccounts();
}

function deposit() {
    let acc = find(depAcc.value);
    let amt = Number(depAmt.value);

    if (!acc || amt <= 0) {
        show("Invalid deposit");
        return;
    }

    acc.balance += amt;
    show("Deposit successful");
    displayAccounts();
}

function withdraw() {
    let acc = find(withAcc.value);
    let amt = Number(withAmt.value);

    if (!acc || amt <= 0 || amt > acc.balance) {
        show("Withdrawal failed");
        return;
    }

    acc.balance -= amt;
    show("Withdrawal successful");
    displayAccounts();
}

function transferMoney() {
    let sender = find(sendAcc.value);
    let receiver = find(recvAcc.value);
    let amt = Number(transAmt.value);

    if (!sender || !receiver) {
        show("Invalid account");
        return;
    }
    if (!sender.kyc) {
        show("Sender KYC not verified");
        return;
    }
    if (sender.balance < amt || amt <= 0) {
        show("Insufficient balance");
        return;
    }

    sender.balance -= amt;
    receiver.balance += amt;
    show("Transfer successful");
    displayAccounts();
}

function find(accNo) {
    return accounts.find(a => a.accNo === accNo);
}

function displayAccounts() {
    let html = "";
    accounts.forEach(a => {
        html += `
        <div class="account-box">
            <b>${a.accNo}</b> | ${a.name}<br>
            Balance: ₹${a.balance} <br>
            KYC: ${a.kyc ? "Verified" : "Not Verified"}
        </div>`;
    });
    document.getElementById("accounts").innerHTML = html;
}

function show(msg) {
    document.getElementById("output").innerText = msg;
}

/* input shortcuts */
const accNoInput = document.getElementById("accNo");
const nameInput = document.getElementById("name");
const balanceInput = document.getElementById("balance");
const depAcc = document.getElementById("depAcc");
const depAmt = document.getElementById("depAmt");
const withAcc = document.getElementById("withAcc");
const withAmt = document.getElementById("withAmt");
const sendAcc = document.getElementById("sendAcc");
const recvAcc = document.getElementById("recvAcc");
const transAmt = document.getElementById("transAmt");