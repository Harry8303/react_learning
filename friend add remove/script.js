var change = document.querySelector("h3");
var add = document.querySelector("#add");

var check=0;

add.addEventListener("click", function() {
    if(check===0){
        change.innerHTML = "Friend";
        change.style.color = "green";
        add.innerHTML="Remove friend";
        check=1;
    }
    else{
        change.innerHTML = "Stranger";
        change.style.color = "red";
        add.innerHTML="Add friend";
        check=0;
    }
});
