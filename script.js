 var t =  prompt("What is your name")
     var tick = document.getElementById("name").innerHTML = t + " report"
   

             function suii() {

                var abc = document.getElementById("abc").value 
                var x   = document.getElementById("math").value 
                var it = document.getElementById("it").value 
                var ronaldo = document.getElementById("hist").value 

                var avg = parseInt(abc) + parseInt(x) +parseInt(it)  + parseInt(ronaldo)
                document.getElementById("avg").value = avg/4

                var total = parseInt(abc) + parseInt(x) +parseInt(it)  + parseInt(ronaldo)
                document.getElementById("tot").value = total

                var el = parseInt(abc)
                console.log(el)
                if(el<=35) {
                    document.getElementById("el").value = "F"
                }
                else if(el<=50 && el>35) {
                    document.getElementById("el").value = "D"
                }


                else if(el<=60 && el>50) {
                    document.getElementById("el").value = "C2"
                }

                                else if(el<=70 && el>60) {
                    document.getElementById("el").value = "C1"
                }

                                else if(el<=80 && el>70) {
                    document.getElementById("el").value = "B2"
                }

                                else if(el<=90 && el>80) {
                    document.getElementById("el").value = "B1"
                }

                                else if(el<=95 && el>90) {
                    document.getElementById("el").value = "A2"
                }

                                else if(el<=100 && el>95) {
                    document.getElementById("el").value = "A1"
                }

                var fl = parseInt(x)
                console.log(fl)

                if(fl<=35) {
                    document.getElementById("fl").value = "F"
                }
                else if(fl<=50 && fl>35) {
                    document.getElementById("fl").value = "D"
                }


                else if(fl<=60 && fl>50) {
                    document.getElementById("fl").value = "C2"
                }

                                else if(fl<=70 && fl>60) {
                    document.getElementById("fl").value = "C1"
                }

                                else if(fl<=80 && fl>70) {
                    document.getElementById("fl").value = "B2"
                }

                                else if(fl<=90 && fl>80) {
                    document.getElementById("fl").value = "B1"
                }

                                else if(fl<=95 && fl>90) {
                    document.getElementById("fl").value = "A2"
                }

                                else if(fl<=100 && fl>95) {
                    document.getElementById("fl").value = "A1"
                }

                var rl = parseInt(it)
                console.log(rl)

                if(rl<=35) {
                    document.getElementById("rl").value = "F"
                }
                else if(rl<=50 && rl>35) {
                    document.getElementById("rl").value = "D"
                }


                else if(rl<=60 && rl>50) {
                    document.getElementById("rl").value = "C2"
                }

                                else if(rl<=70 && rl>60) {
                    document.getElementById("rl").value = "C1"
                }

                                else if(rl<=80 && rl>70) {
                    document.getElementById("rl").value = "B2"
                }

                                else if(rl<=90 && rl>80) {
                    document.getElementById("rl").value = "B1"
                }

                                else if(rl<=95 && rl>90) {
                    document.getElementById("rl").value = "A2"
                }

                                else if(rl<=100 && rl>95) {
                    document.getElementById("rl").value = "A1"
                }

                var pl = parseInt(ronaldo)
                console.log(pl)

                if(pl<=35) {
                    document.getElementById("pl").value = "F"
                }
                else if(pl<=50 && pl>35) {
                    document.getElementById("pl").value = "D"
                }


                else if(pl<=60 && pl>50) {
                    document.getElementById("pl").value = "C2"
                }

                                else if(pl<=70 && pl>60) {
                    document.getElementById("pl").value = "C1"
                }

                                else if(pl<=80 && pl>70) {
                    document.getElementById("pl").value = "B2"
                }

                                else if(pl<=90 && pl>80) {
                    document.getElementById("pl").value = "B1"
                }

                                else if(pl<=95 && pl>90) {
                    document.getElementById("pl").value = "A2"
                }

                                else if(pl<=100 && pl>95) {
                    document.getElementById("pl").value = "A1"
                }

                var kl = parseInt(abc) + parseInt(x) +parseInt(it)  + parseInt(ronaldo)
                console.log(kl)
                if(kl<=50) {
                    document.getElementById("kl").value = "F"
                }

                

                else if(kl<=100 && kl>50) {
                    document.getElementById("kl").value = "D"
                }


                else if(kl<=150 && kl>100) {
                    document.getElementById("kl").value = "C2"
                }

                                else if(kl<=200 && kl>150) {
                    document.getElementById("kl").value = "C1"
                }

                                else if(kl<=250 && kl>200) {
                    document.getElementById("kl").value = "B2"
                }

                                else if(kl<=300 && kl>250) {
                    document.getElementById("kl").value = "B1"
                }

                                else if(kl<=350 && kl>300) {
                    document.getElementById("kl").value = "A2"
                }

                                else if(kl<400 && kl>350) {
                    document.getElementById("kl").value = "A1"
                }

                var hi = kl
                console.log(hi)
                if(hi<=50) {
                    document.getElementById('hi').innerHTML= t + " You are going to office from tmw this kind of marks are not accepteble😡😡"
                }
 



                else if(hi<=100 && hi>50) {
                    document.getElementById('hi').innerHTML= t + " This is the kind of marks you get " + total + " out of 400!!!!!!!, if someone get to know your marks they will laugh on you🤧"
                }


                else if(hi<=150 && hi>100) {
                    document.getElementById('hi').innerHTML= t + " Unbelievable marks!!!!!Fantastic marks go go play games in yor phone that is what you can do all day ,I willl tell your Father about these marks you wait😈😈"
                }

                                else if(hi<=200 && hi>150) {
                   document.getElementById('hi').innerHTML= t + " Wow " + t +  " What a marks i should be proud that i got a son like you who can do nothing but play games all  day🤯"
                }

                                else if(hi<=250 && hi>200) {
                   document.getElementById('hi').innerHTML= t + " Such marks are not acceptable you should be shameful on getting this kind of marks👺"
                }

                                else if(hi<=300 && hi>250) {
                    document.getElementById('hi').innerHTML= t + " Bad Bad Very bad marks i told you to leave your phone and study all your friends will go higher and you will remain here only🤬🤬"
                }

                                else if(hi<=350 && hi>300) {
                   document.getElementById('hi').innerHTML= t + " A2!!!!!!!!!! This grade is not good you have done better 😤😤"
                }

                                else if(hi<400 && hi>350) {
                    document.getElementById('hi').innerHTML= t + " Wow you got great marks overall you got " + total +" out of 400 .What will you like to eat in dinner today??Whatever you say will be made😁😁"


                }

                var per = (total/400)*100
                     document.getElementById("per").value = "Percentage = " + Math.round(per) + "%"

                var bro = parseFloat(per)
                console.log(bro)
                if(per >= 33) {
                document.getElementById('bro').innerHTML = "Pass"
                }

                else if(per<33) {
                document.getElementById('bro').innerHTML = "Fail"
                }

                var lamp = per
                console.log(lamp) 
                    if(lamp == 0 ) {
                        document.getElementById('lamp').innerHTML = "You have been expelled from the school for getting such bad grades Bye bye sweetheart💌"
                }

                var ram = per
                console.log(ram)
                if(ram == 0 ) {
                    document.getElementById('ram').innerHTML = "Principal review :-"
                }

                var rom = total
                console.log(rom)
                if(rom<=400 && rom>=0)
                    document.getElementById('rom').innerHTML = "mother review :-"


              
                                                                  

            }   


