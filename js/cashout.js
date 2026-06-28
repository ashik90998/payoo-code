document.getElementById('cashout-btn').addEventListener('click', function () {
    //     //1- get the agent number 
    const cashoutNumber = getVaueFromInput("cashout-number")
    if (cashoutNumber.length != 11) {
        alert('Invalid Number')
        return
    }
    //2- get the amount
    const cashoutAmount = getVaueFromInput('cashout-amount')
    //3- get the current balance
    const currentBalance = getBalance()
    //4- calculate new balance
    const newBalance = currentBalance - Number(cashoutAmount)
    if (newBalance < 0) {
        alert("Invalid Amount")
        return;
    }
    const pin = getVaueFromInput('cashout-pin');
    if (pin === "1234") {
        alert('Cashout successfull')
        setBalance(newBalance)
        //1- history-container ke dhore niye asbo
        const history = document.getElementById('history-container')

        //2- new div create korbo
        const newHistory = document.createElement('div')

        //3- new div e innerHTML korbo
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-200">
            Cashout ${cashoutAmount}TK Success to ${cashoutNumber} at ${new Date()}
        </div>
        `
        //4- history-container e new div append korbo
        history.append(newHistory)
    } else {
        alert('Invalid pin')
        return
    }
})








// document.getElementById('cashout-btn').addEventListener('click', function(){
//     const cashoutNumberInput = document.getElementById('cashout-number');
//     const cashoutNumber = cashoutNumberInput.value;
//     // console.log(cashoutNumber)
//     if(cashoutNumber.length !=11){
//         alert("Invalid Agent Number")
//         return;
//     }

//     //2- get the amount , validat, convert to numaber
//     const cashoutAmountInput = document.getElementById('cashout-amount')
//     const cashoutAmount = cashoutAmountInput.value
//     // console.log(cashoutAmount)

//     //3- get the current balance , validat, convert to numaber
//     const blanceElement = document.getElementById('balance')
//     const balance = blanceElement.innerText
//     // console.log(balance)

//     //4- calculate new balance
//     const newBalance = Number(balance) - Number(cashoutAmount)
//     if(newBalance < 0){
//         alert("Invalid Amount")
//         return;
//     }

//     //5- get the pin and varify
//     const cashoutPinInput = document.getElementById('cashout-pin')
//     const pin = cashoutPinInput.value
//     if(pin === '1234'){
//         //5-1:::> show an alert > set balance
//         alert('Cashout successfull')
//         blanceElement.innerText = newBalance;
//     }else{
//         //5-2:::> show an error alert > return
//         alert('Invalid Pin');
//         return
//     }
// })