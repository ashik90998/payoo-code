document.getElementById('transfer-btn').addEventListener('click', function () {
    //1- get the user account number
    const accountNumber = getVaueFromInput('transfer-number')
    // console.log(accountNumber)
    if (accountNumber.length != 11) {
        alert('Invalid Account Number');
        return;
    }
    // 2- get  the amont 
    const transferAmount = getVaueFromInput('transfer-amount')
    
    //3- get the current balance
    const currentBalance = getBalance()
    //4- calculate the balance
    const newBalance = currentBalance - Number(transferAmount)
    if(newBalance < 0){
        alert('Invalid amount')
        return
    }

    const pin = getVaueFromInput('transfer-pin')
    if(pin == "1234"){
        alert('Transfer money successfully')
        setBalance(newBalance)
        
    }else{
        alert('Invalid pin')
        return
    }

})