const display = document.getElementById("display")
        function appendValue(value){
            const Number = display.value.split(/[\+\-\*\/]/).pop()
            if(value==="." && Number==="."){
                return
            }
            
        if(value==="." && display.value===""){
            display.value = "0"
            return
        }
        display.value+=value
        }
        function clearDisplay(){
            display.value=""
        }
        function calculate(){
            try{
                display.value=eval(display.value)
            }catch{
                display.value="syntaxError"
            }
        }