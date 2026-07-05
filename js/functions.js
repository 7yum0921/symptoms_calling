$(function() {

    goIndex();


    // 回首頁
    $(".logo").click(function(){
        goIndex();
    })
    $("#type_btn").click(function(){
        goIndex();
    })
    // 點下一頁按鈕
    $('#btn_next').click(function(){
        goRule();
    })
    // 點about
    $('#btn_goAbout').click(function(){
        goAbout();
    })

    // 點detail wrapper
    $('#about_detail_wrapper').click(function(){

    })
    // 點type按鈕 
    $('#btn_type').click(function(){
        goType();
    })

    // 點五個人物
    $('.about_wrapper').click(function(){
        clicked = this.id.split("_")[1];
        $("#about_detail_wrapper>img").attr("src","images/about_detail_"+clicked+".png");
        $('#about_detail_wrapper').css("top","50%");
    })
    $('#about_detail_bth').click(function(){
        $('#about_detail_wrapper').css("top","-100%");
    })

    // 點start按鈕
    $('#btn_start').click(function(){
        window.location = 'test.html';
    })
    // 點結果頁面UP按鈕
    $('#test_wrapper').on('click','.up',function(){
        $('.up>img').attr("src","images/btn_down.png");
        $('.up').css("top","0");
        $('.up').attr("class","down");
        $('#test_result_box').css("top","0");
    })
    $('#test_wrapper').on('click','.down',function(){
        $('.down>img').attr("src","images/btn_up.png");
        $('.down').css("top","calc(100vh - 50px)");
        $('.down').attr("class","up");
        $('#test_result_box').css("top","100%");
    })


    // 設定預設寬度
    $("#type_img_box").css("width",$('#main_type').outerWidth()-200);

    function goIndex(){
        // $('#main_index').css("opacity","1");
        $('.contents').css("display","none");
        $('#main_index').css("display","grid");
    }
    function goRule(){
        // $('#main_index').css("opacity","0");
        //setTimeout(function(){要執行的程式}, 毫秒);
        // setTimeout(function(){$('#main_index').css("display","none");},200);
        // $('#main_rule').css("display","block");
        $('.contents').css("display","none");
        $('#main_rule').css("display","block");
    }
    function goAbout(){
        $('.contents').css("display","none");
        $('#main_about').css("display","block");
    }
    function goType(){
        $('.contents').css("display","none");
        $('#main_type').css("display","block");
    }




    // 以下為題目
    var test = [
        ["","","","","",""],
        ["1","一拿起手機，你會...","打開社群軟體(FB、IG)","打開遊戲or看影片","看電量or通知","2","3","4"],
        ["2","打開社群軟體之後，你會...","看看別人的限時動態","看看自己的版面","","5","6",""],
        ["3","你會玩遊戲還是找影片看咧?","當然是要玩遊戲啊","當然是爽看影片啊","","7","8",""],
        ["4","訊息通知會讓你感到焦慮嗎?","會，訊息通知真的壓力好大","不會，只是一般聊天訊息啦","","9","10",""],
        ["5","你會滑完所有人的動態嗎?","會，我喜歡全部點完!","不會，看完真的好麻煩","","11","12",""],
        ["6","你會更在意 ˍˍˍ?","自己貼文的按讚數","自己的照片好不好看","","13","14",""],    
        ["7","你會被玩遊戲或是逛購物網站影響什麼?","每次不小心逛一逛都會花掉錢錢","每次不小心逛一逛都會花掉大量時間，但不一定會花錢","","15","16",""],
        ["8","你會因為看影片而花掉很多時間嗎?","會，常常不小心廢寢忘食","不會，我只有拿來配飯而已啦","","15","10",""],
        ["9","電量下降會讓你感到焦慮嗎?","會，想要充電充飽飽","不會，想到的時候才會充電","","16","10",""],
        ["10","會不會回訊息?","回訊息好麻煩","我都會看到就回耶","","18","16",""],
        ["11","你會邊滑貼文邊按讚嗎?","覺得好看就按了","我比較希望別人按我讚","","A","12",""],
        ["12","希望獲得按讚數是因為?","滿足自己的成就感","希望大家覺得我的照片很好看","","A","B",""],
        ["13","我更喜歡 ˍˍˍ?","出去玩打卡","出去玩拍照","","12","14",""],
        ["14","吃東西前先 ˍˍˍ?","拍照拍照!","當然是直接吃啊~","我滑一下手機再吃","B","17","17"],
        ["15","喜歡晚上滑手機滑到很晚?","沒錯!就是要熬夜追劇、看 漫畫啊","還好耶~我想睡就睡了","","17","14",""],
        ["16","我希望我的手機 ˍˍˍ?","電量一直100%","不要有人一直傳訊息或打電話給我","","F","18",""],
        ["17","等食物上桌前會 ˍˍˍ?","玩一場遊戲啦!","看個影片、漫畫、反正就是等等再吃啦","","C","D",""],
        ["18","平時朋友打電話or傳訊息給你，你會ˍˍˍ?","不！我不想回訊息、接電話！","繼續滑手機，想回再回","","E","15",""],
    ];
    var answer = ["images/test_A.png","images/test_B.png","images/test_C.png","images/test_D.png","images/test_E.png","images/test_F.png"];
    var answerB = ["images/result_A.png","images/result_B.png","images/result_C.png","images/result_D.png","images/result_E.png","images/result_F.png"];
    var answerC = ["images/result_A_detail.png","images/result_B_detail.png","images/result_C_detail.png","images/result_D_detail.png","images/result_E_detail.png","images/result_F_detail.png"];

    // 給預設資料
    
    current = 1;
    record = [0];
    changeTest(current);
    // 上一題的題號

    // 點擊事件
    $('#test_a').click(function(){
        record[record.length] = test[current][0];
        current = test[current][5];
        if(isNaN(current) == false){
            changeTest(current);
        }else{
            changToAns();
        }
    })
    $('#test_b').click(function(){
        record[record.length] = test[current][0];
        current = test[current][6];
        if(isNaN(current) == false){
            changeTest(current);
        }else{
            changToAns();
        }
    })
    $('#test_c').click(function(){
        record[record.length] = test[current][0];
        current = test[current][7];
        if(isNaN(current) == false){
            changeTest(current);
        }else{
            changToAns();
        }
    })

    $('#btn_test').click(function(){
        if(record[record.length-1]==0){
            window.location = 'index.html';
        }else{
            current = record[record.length-1];
            changeTest(record[record.length-1]);
            record.pop();
        }
        
    })

    function changeTest(num){
        $("#test_q").html('<span class="icon-play3"></span>'+test[num][1]);
        $("#test_a").html(test[num][2]);
        $("#test_b").html(test[num][3]);
        if(test[num][4].length==0){
            $('#test_c').css("opacity","0");
            $("#test_c").html("");
        }else{
            $('#test_c').css("opacity","1");
            $('#test_c').html(test[num][4]);
        }
    }

    function changToAns (){
        $("#btn_up").css("display","block");
        $("#test_img").css("display","block");
        selecter = $("#test_q_box");
        selecter.html("");
        selecter.css("display","grid");
        if(current=="A"){
            selecter.html("<div class='right'>診斷報告出爐，你接近</div>"+'<img src="'+answer[0]+'">');
            $("#test_img").attr("src",answerB[0]);
            $("#result_img").attr("src",answerC[0]);
        }else if(current=="B"){
            selecter.html("<div class='right'>診斷報告出爐，你接近</div>"+'<img src="'+answer[1]+'">');
            $("#test_img").attr("src",answerB[1]);
            $("#result_img").attr("src",answerC[1]);
        }else if(current=="C"){
            selecter.html("<div class='right'>診斷報告出爐，你接近</div>"+'<img src="'+answer[2]+'">');
            $("#test_img").attr("src",answerB[2]);
            $("#result_img").attr("src",answerC[2]);
        }else if(current=="D"){
            selecter.html("<div class='right'>診斷報告出爐，你接近</div>"+'<img src="'+answer[3]+'">');
            $("#test_img").attr("src",answerB[3]);
            $("#result_img").attr("src",answerC[3]);
        }else if(current=="E"){
            selecter.html("<div class='right'>診斷報告出爐，你接近</div>"+'<img src="'+answer[4]+'">');
            $("#test_img").attr("src",answerB[4]);
            $("#result_img").attr("src",answerC[4]);
        }else if(current=="F"){
            selecter.html("<div class='right'>診斷報告出爐，你接近</div>"+'<img src="'+answer[5]+'">');
            $("#test_img").attr("src",answerB[5]);
            $("#result_img").attr("src",answerC[5]);
        }
        
    }

})