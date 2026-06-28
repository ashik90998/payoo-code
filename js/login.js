document.getElementById('login-btn').addEventListener('click', function () {
    // get the mobile number inpute
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    // console.log(contactNumber)
    // get the pin
    const inputPin = document.getElementById('input-pin');
    const pin = inputPin.value;
    // console.log(pin);
    // match pin & number
    if (contactNumber == "01964237749" && pin == "1234") {
        // true:::>> alert > hompage
        alert('login success');

        // window.location.replace('/home.html')
        window.location.assign('home.html')

    } else {
        alert('login faild');
        return;
    }
    // true:::>> alert > return
})