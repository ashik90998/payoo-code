document.getElementById('add-money-btn').addEventListener('click', function () {
    //1- bank account get
    const bankAccount = getVaueFromInput('add-money-bank')
    if (bankAccount == 'Select a Bank') {
        alert('Please select a bank')
        return;
    }
    //2- get bank account number
    const accno = getVaueFromInput('add-money-number');
    if (accno.length != 11) {
        alert('Invalid Acc no')
        return
    }
    //3- get amount
    const amount = getVaueFromInput('add-money-amount')
    const currentBalance = getBalance()
    const newBalance = currentBalance + Number(amount)
    const pin = getVaueFromInput('add-money-pin')
    if (pin == '1234') {
        alert(`Add Money Success from
             ${bankAccount} 
             at ${new Date()}`)
        setBalance(newBalance)

        //1- history-container ke dhore niye asbo
        const history = document.getElementById('history-container')
        //2- new div create korbo
        const newHistory = document.createElement('div')
        //3- new div e innerHTML korbo
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-200">
            Add Money ${amount}TK Success from ${bankAccount} , acc-no ${accno} at ${new Date()}
        </div>
        `
        //4- history-container e new div append korbo
        history.append(newHistory)
    } else {
        alert('Invalid Pin')
        return
    }
})