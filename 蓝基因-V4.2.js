var record
var xueqi = rawInput("请输入学期", "大二期末");
alert(xueqi);
function hasNullValue(obj) {
    // 检查对象是否为 null  
    if (obj === null) {
        return true;
    }

    // 检查对象是否为数组  
    if (Array.isArray(obj)) {
        return obj.some(hasNullValue); // 对数组中的每个元素递归检查  
    }

    // 检查对象的每个属性  
    if (typeof obj === 'object' && obj !== null) {
        console.log(obj)
        return Object.values(obj).some(hasNullValue); // 对对象的每个值递归检查  
    }

    // 如果不是对象或数组，返回 false  
    return false;
}

function get_cls() {
    /*
    let discuss = id("com.yikaobang.yixue:id/include_title_center").findOne(5000);  
    if(discuss==null){
        reset()
        return get_cls()
    }else{
        let cls = discuss.text();
        console.log(cls);  
        return cls;  
    }


*/

    var targetView = id("include_title_center").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            //console.log(element.text());
            return element.text();
        }
    }

}

function get_frame() {
    let layoutlist = [];
    let option_div = className("android.widget.LinearLayout").find();
    for (let i = 0; i < option_div.length; i++) {
        let element = option_div[i];
        if (element.childCount() > 0) { // 判断是否有子元素  
            for (let j = 0; j < element.children().length; j++) {
                let child = element.children()[j];
                if (child != null) {
                    if (child.id() == "com.yikaobang.yixue:id/qlistview") {
                        layoutlist.push(element);
                    }
                }
            }
        }
    }
    return layoutlist;
}

function get_unit() {

    /*
    let discuss = id("questiondetails_tv_title").findOne(500)
    if(discuss!=null){
        console.log(discuss.text())
        return(discuss.text())
    }else{
        return(null)
    }

*/

    var targetView = id("questiondetails_tv_title").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            //console.log(element.text());
            return element.text();
        }
    }
}

function get_mode(frame) {
    /*
    for (let i = 0; i < frame.children().length; i++) {  
        let a = frame.children()[i];  
        if (a!=null&&a.className() == "android.view.ViewGroup" && a.childCount() > 0) { // 检查子元素数量  
            for (let j = 0; j < a.children().length; j++) {  
                let b = a.children()[j];  
                if (b!=null&&b.childCount() > 0) { // 检查子元素数量  
                    for (let k = 0; k < b.children().length; k++) {  
                        let c = b.children()[k];  
                        if (c!=null&&c.id() == "com.yikaobang.yixue:id/typeStr") {  
                            console.log(c.text());  
                            return c.text();  
                        }  
                    }  
                }  
            }  
        }  
    }  




    */

    var targetView = id("typeStr").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            //console.log(element.text());
            return element.text();
        }
    }
}


function get_test(frame) {
    var test = ""
    var targetView = id("titletv").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            //console.log(element.text());
            test += element.text() + "\n";
        }
    }
    //去除最后一个换行符
    test = test.substring(0, test.length - 1);
    return test;
}

function get_answer(frame) {
    /*
    for (let i = 0; i < frame.children().length; i++) {  
        let a = frame.children()[i];  
        if (a!=null&&a.className() == "android.widget.LinearLayout" && a.childCount() > 0) { // 检查子元素数量  
            for (let j = 0; j < a.children().length; j++) {  
                let b = a.children()[j];  
                if (b!=null&&b.className() == "android.widget.RelativeLayout" && b.childCount() > 0) { // 检查子元素数量  
                    for (let k = 0; k < b.children().length; k++) {  
                        let d = b.children()[k];  
                        if (d!=null&&d.id() == "com.yikaobang.yixue:id/questiondetails_tv_Answer") {
                            console.log(d.text());  
                            return d.text().replace("答案：","");  
                        }  
                    }  
                }  
            }  
        }  
    }  
    */

    var targetView = id("questiondetails_tv_Answer").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            //console.log(element.text().replace("答案：",""));
            return element.text().replace("答案：", "");
        }
    }
    return (null)
}


function get_option(frame) {
    let options = [];
    //id("qlistview") 
    var targetView = id("QuestionOptions_item_tv_content").find();
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        //console.log(element.text());
        if (element && element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            options.push(element.text());
        }
    }
    //console.log(options);
    return options;
}
function dd_text(frame, id) {
    if (frame.childCount() > 0) {
        for (let i = 0; i < frame.length; i++) {
            let a = frame[i];
            if (a.id() == id) {
                return a.text();
            } else {
                let result = dd_text(a, id);
                if (result !== null) {
                    return result; // 找到后返回结果  
                }
            }
        }
    }
    return null;
}

function get_point(frame) {
    var targetView = id("questiondetails_tv_content_ques1").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            //console.log(element.text());
            return element.text();
        }
    }

    return "";
}

function get_discuss(frame) {

    var targetView = id("questiondetails_tv_contents").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            //console.log(element.text());
            return element.text();
        }
    }

    return "";
}

function get_numb() {
    var targetView = id("pagenumtv").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            let numlist = element.text().replace(" ", "").split("/")[0]
            //console.log(numlist);
            return numlist;
        }
    }

}

function get_unit_all_numb() {
    var targetView = id("pagenumtv").find(); // 添加
    for (let i = 0; i < targetView.length; i++) {
        let element = targetView[i];
        if (element.bounds().centerX() > 0 && element.bounds().centerX() < device.width) {
            let numlist = element.text().replace(" ", "").split("/")[1]
            //console.log(numlist);
            return numlist;
        }
    }

}

function getFormattedTimestamp() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const milliseconds = String(now.getMilliseconds()).padStart(3, '0');
    return `${year}-${month}-${day}-${hours}-${minutes}-${seconds}-${milliseconds}`;
}

function fetch() {
    console.log("开始拉取");
    let timestamp = getFormattedTimestamp();
    f = '1'
    let test = {
        name: timestamp,
        cls: get_cls(),
        numb: get_numb(),
        all_numb: get_unit_all_numb(),
        unit: get_unit(f),
        mode: get_mode(f),
        test: get_test(f),
        option: get_option(f),
        answer: get_answer(f),
        point: get_point(f),
        discuss: get_discuss(f)
    };
    return test;
}

function savejson(test) {         //  保存为json文件 到 /sdcard/tests/
    let name = "/sdcard/tests/" + test.name + ".json"
    record = test
    const jsonData = JSON.stringify(test, null, 2); // 第二个参数用于格式化，2 表示缩进两个空格  
    files.create(name);
    files.write(name, jsonData)
    console.log("\n####保存成功####\n\n\n")
    return (jsonData)
}

function exit() {   //done
    app.openAppSetting(app.getPackageName("蓝基因"))
    text("强行停止").findOne().click()
    text("确定").findOne().click()
    sleep(3000)
}

function sim_click_continue() {
    const maxTry = 20;
    let count = 0;
    while (count < maxTry) {
        let btn = id("img_continue").findOnce();
        if (btn) {
            let b = btn.bounds();
            // 检查控件是否在可见屏幕内（上下边界在屏幕范围内）
            if (b.top < device.height - 150 && b.bottom > 50) {
                click(b.centerX(), b.centerY());
                console.log("点击成功");
                break;
            }
        }
        // 未找到可见控件则滑动
        swipe(device.width / 2, device.height * 0.8, device.width / 2, device.height * 0.3, 500);
        count++;
        sleep(1000); // 增加等待时间，确保控件加载
    }
    if (count >= maxTry) {
        console.log("未找到目标")
        reset()
        return false
    }
    console.log(count >= maxTry ? "未找到目标" : "完成");
}


function sim_click(txt) {
    const maxTry = 20;
    let count = 0;

    while (count < maxTry) {
        let btn = text(txt).findOnce();
        if (btn) {
            let b = btn.bounds();
            // 检查控件是否在可见屏幕内（上下边界在屏幕范围内）
            if (b.top < device.height - 150 && b.bottom > 50) {
                click(b.centerX(), b.centerY());
                console.log("点击成功");
                break;
            }
        }
        // 未找到可见控件则滑动
        swipe(device.width / 2, device.height * 0.8, device.width / 2, device.height * 0.3, 500);
        count++;
        sleep(1000); // 增加等待时间，确保控件加载
    }
    if (count >= maxTry) {
        console.log("未找到目标")
        reset()
        return false
    }
    console.log(count >= maxTry ? "未找到目标" : "完成");
}

function sim_self_click(txt) {
    let uniter = text(txt).findOne(250)
    while (uniter == null) {
        swipe(700, 2000, 700, 1800, 500)
        //sleep(250)
        uniter = text(txt).findOne(250)
    }
    let uniter1 = uniter.bounds()
    console.log(uniter1.centerY())


    click(uniter1.right, uniter1.centerY())
}

function reset() {
    console.log("重置")
    if (id("close").exists()) {
        console.log("广告")
        id("close").findOne().click()
    }
    exit()
    app.launchApp("医考帮")
    while (!(id("close").exists() || text("错题").exists())) {
        sleep(250)
        if (text("点击刷新页面").exists()) {
            sim_click("点击刷新页面")
        }

    }

    sleep(3000)
    if (id("close").exists()) {
        console.log("广告")
        id("close").findOne().click()
    }
    // click(720,179)
    sleep(1000)

    text(xueqi).findOne().parent().click()//调整学期
    console.log("点击横栏项目")

    sleep(5000)
    if (id("close").exists()) {
        console.log("广告")
        id("close").findOne().click()

    }
    console.log(record)
    console.log(record.cls)
    //sim_click(record.cls)
    sim_click_continue()
    console.log(record.unit)
    sleep(3000)
    if (id("close").exists()) {
        console.log("广告")
        id("close").findOne().click()

    }

    //sim_click(record.unit)
    sim_click_continue()
    if (id("close").exists()) {
        console.log("广告")
        id("close").findOne().click()

    }
    let numb = record.numb.split("/")[0]
    console.log('1')
    sleep(3000)
    sim_click('1')
    sleep(3000)

}

function main() {
    var numb = 1
    var json = null
    for (let i = 0; i < 20000; i++) {

        if (id("close").exists()) {
            console.log("!!!resetB!!!")
            reset()
        }

        if (text("背题模式").exists()) {
            console.log(json)
            console.log("!!!resetA!!!")
            reset()
        }

        if (text("进入下一章").exists()) {
            console.log("切换章节")
            text("进入下一章").findOne().click()
            sleep(5000)

            text("1").findOne(8000).parent().click()
            // click(160,657)
            sleep(500)

        }

        // if(id("banner"))

        json = fetch();
        //console.log(json);  
        if (hasNullValue(json)) {
            console.log("\n跳过保存\n\n")
            continue;

        } else {


            if (json.cls == json.unit) {
                console.log("发现未读取到unit，重置")
                reset()
                continue
            } else {


                savejson(json);
            }



        }

        //*/

        //sleep(25);  
        swipe(1000, 1000, 700, 1000, 10);
        sleep(100);
        if (id("tv_next").findOne(10)) {

            console.log("切换章节");
            id("tv_next").findOne(10).click();
            sleep(5000);
            //判断是否存在章节脱节
            var a = id("rel").findOne(10).click();
            // click(156, 721);  
            sleep(500);
        }
    }
}

app.launchApp("医考帮");
files.create("/sdcard/tests/");
main();