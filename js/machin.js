

//machin id -> inpute value

function getVaueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value
    console.log(id, value)
    return value;
}

// machin -> balace
function getBalance(){
    const balanceElement = document.getElementById('balance')
    const balance = balanceElement.innerText;
    console.log('current balance')
    return Number(balance)
}

// machin value -> set Balanec
function getBalance(){
    const balanceElement = document.getElementById('balance')
    return Number(balanceElement.innerText)
}

function setBalance (value){
    const balanceElement = document.getElementById('balance')
    balanceElement.innerText = (value);
}

//machin id > hide all > show id
function showOnly(id){
    const addMoney = document.getElementById('add-money')
    const cashout = document.getElementById('cashout')
    const history = document.getElementById('history')
    // console.log(`add-money- ${addMoney}, Cashout ${cashout}`)
    // shobai ke tumi hide kore dao
    addMoney.classList.add("hidden")
    cashout.classList.add("hidden")
    history.classList.add("hidden")

    // id wala element ta ke show kora
    const selected = document.getElementById(id);
    selected.classList.remove('hidden')
}