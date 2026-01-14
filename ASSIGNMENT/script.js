document.getElementById("myForm").addEventListener("submit", function(event){
        event.preventDefault();

    let name = document.getElementById(`name`);
    let email = document.getElementById(`email`);
    let number = document.getElementById(`number`);
    let message = document.getElementById(`message`);

    if(name.value === ""||email.value ===""||number.value === ""||message.value ===""){
        alert("All fields are required");
        return;
    }
    if(!isNaN(name.value)){
        alert("Name should conatin letters only!");
        return;
    }
    if(!email.value.includes("@")) {
        alert("Please enter a valid email");
        return;
    }
    if(isNaN(number.value)){
        alert("Phone number should contain numbers only");
        return;
    }

    alert("Form submitted successfully");
    this.reset();
});