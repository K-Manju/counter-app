    let display = document.querySelector("h1");
        let increase = document.querySelector(".increase");
        let decrease = document.querySelector(".decrease");

        let count =0;
        function add(){
            count += 1;
            display.innerText = count;
            
        }
        increase.addEventListener("click", add);
        function del(){
            if(count > 0){
            count -= 1;
            display.innerText = count;
            }
        }
        decrease.addEventListener("click", del);