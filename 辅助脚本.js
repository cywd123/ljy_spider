//app.launchApp("蓝基因");
//files.create("/sdcard/tests/");

function close_ad() {   //关闭开屏广告
    if (id("close").exists()) {
        //console.log("Close AD")
        id("close").findOne().click()
    }
    if (id("tv_close").exists()) {
        //console.log("Close tv_close")
        id("tv_close").findOne().click()
    }
    if (id("home_right_close_img").exists()) {
        //console.log("Close home_right_close_img")
        id("home_right_close_img").findOne().click()
    }

}

function exit() {   //关闭蓝基因
    app.openAppSetting(app.getPackageName("蓝基因"))
    text("强行停止").findOne().click()
    text("确定").findOne().click()
    sleep(3000)
}

function start() {   //启动蓝基因,3秒后关闭广告
    app.launchApp("蓝基因")
    sleep(3000)
    close_ad()

}

function visibleFilter(targets) {   //过滤可见控件
    if (targets.length == 0) {
        return []
    }

    let visibleTargets = targets.filter(target => {
        let b = target.bounds();
        return b.centerY() > 0 && b.centerY() < device.height && b.centerX() > 0 && b.centerX() < device.width;
    });
    return visibleTargets

}

function ThisPageFilter(input) {   //过滤可见控件
    if (input.length == 0) {
        return []
    }
    let ThisPageFilters = input.filter(target => {
        let b = target.bounds();
        return b.centerX() > 0 && b.centerX() < device.width;
    });

    //console.log("原始控件数量：", input.length)
    //console.log("当前页面可见控件数量：", ThisPageFilters.length)
    return ThisPageFilters

}

function read_subject() {   //读取所有题库： 期末考试（西医）、水平测试
    sub = id("tv_tab_title").untilFind()
    let targets = id("tv_tab_title").depth(14).find()

    //console.log("正在检测科目：")
    for (let i = 0; i < targets.length; i++) {
        //console.log(targets[i].text())
    }
}

function read_terms() {  //读取所有学期： 大一 大二
    sub = id("tv_tab_title").untilFind()
    let targets = id("tv_tab_title").depth(25).find()

    let visibleTargets = visibleFilter(targets)
    //console.log("正在检测科目：")

    for (let i = 0; i < visibleTargets.length; i++) {
        //console.log(visibleTargets[i].text())

        let b = visibleTargets[i].bounds();
        //console.log(b.top, b.bottom, b.left, b.right)

        //visibleTargets[i].click()
        //sleep(2000)
    }
}

function sim_click(txt, need_swap = false) {    //模拟点击
    if (!need_swap) {
        let btn = text(txt).exists() ? visibleFilter(text(txt).find())[0] : false
        if (btn) {
            ////console.log(btn)
            let b = btn.bounds();
            click(b.centerX(), b.centerY());
            //console.log("点击成功")
            return true
        }
        else {
            //console.log("未找到按钮")
            return false
        }
    } else {
        const maxTry = 20;
        let count = 0;
        while (count < maxTry) {
            let btn = text(txt).findOnce();
            if (btn) {
                let b = btn.bounds();
                // 检查控件是否在可见屏幕内（上下边界在屏幕范围内）
                if (b.top < device.height && b.bottom > 0) {
                    click(b.centerX(), b.centerY());
                    //console.log("点击成功");
                    return true
                }
            }
            // 未找到可见控件则滑动
            swipe(device.width / 2, device.height * 0.8, device.width / 2, device.height * 0.3, 500);
            count++;
            sleep(1000); // 增加等待时间，确保控件加载
        }
        if (count >= maxTry) {
            //console.log("未找到目标")
            reset()
            return false
        }
        //console.log(count >= maxTry ? "未找到目标" : "完成");
    }
}

/*
function item_layout() {
    let item = className("android.widget.LinearLayout").depth(36).find()
    item = item.filter(item => {
        let b = item.bounds()
        return b.left > 0 && b.right < device.width
    })

    //console.log(item.length)
}
*/

function get_item(fullid) {
    let items = [];
    var x = ThisPageFilter(className("android.widget.TextView").id(fullid).find())
    if (x.length == 0) {
        return ""
    }
    for (let i = 0; i < x.length; i++) {
        items.push(x[i].text())
    }
    return items

}


function get_cls() {   //获取科目
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_one_title").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text(), "\n")
    return x[outid].text()
}

function get_unit() { //获取单元
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_child_title").find())
    if (x.length == 0) {
        return ""
    }

    outid = 0
    //console.log(x[outid].text(), "\n")
    return x[outid].text()
}

function get_mode() {  //获取题型
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_question_type").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0

    //console.log(x[outid].text(), "\n")
    return x[outid].text()
}


function get_test() {  //获取题目
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_question_title").find())
    if (x.length == 0) {
        return ""
    }
    //*/
    outid = 0
    //console.log(x[outid].text(), "\n")
    return x[outid].text()
}


function get_option() {
    let options = [];
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/item_tv_content").find())
    if (x.length == 0) {
        return ""
    }
    for (let i = 0; i < x.length; i++) {
        options.push(x[i].text())
    }
    //console.log(options)
    return options
}


function get_answer() {  //获取正确答案
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_answer_name").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text().match(/[A-Z]/g)?.join(''), "\n")
    return x[outid].text().match(/[A-Z]/g)?.join('')
}

function get_10_point() {  //获取十版解析
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_recovery").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text(), "\n")
    return x[outid].text()
}

function get_9_point() {  //获取九版解析
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_restore").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text(), "\n")
    return x[outid].text()
}

function get_discuss() {  //获取讨论解析
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_explain").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text(), "\n")
    return x[outid].text()
}

function get_last_update() {  //获取最后更新时间
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_question_time").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text().replace("内容持续校对升级，最近更新时间：", ""), "\n")
    return x[outid].text().replace("内容持续校对升级，最近更新时间：", "")
}



function get_numb() {
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_progress_current").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text().replace(" ", "").split("/")[0], "\n")
    return x[outid].text().replace(" ", "").split("/")[0]


}

function get_unit_all_numb() {
    var x = ThisPageFilter(className("android.widget.TextView").id("com.lanjiyin.lanjiyin:id/tv_progress_max").find())
    if (x.length == 0) {
        return ""
    }
    outid = 0
    //console.log(x[outid].text().replace(" ", "").split("/")[1], "\n")
    return x[outid].text().replace(" ", "").split("/")[1]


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
    //console.log("开始拉取");
    let timestamp = getFormattedTimestamp();
    let test = {
        name: timestamp,
        cls: get_cls(),
        unit: get_unit(),
        mode: get_mode(),
        test: get_test(),
        option: get_option(),
        answer: get_answer(),
        nine_point: get_9_point(),
        ten_point: get_10_point(),
        discuss: get_discuss(),
        last_update: get_last_update(),
        numb: get_numb(),
        all_numb: get_unit_all_numb(),
    };
    return test;
}

function main() {
    //close_ad()
    //read_terms()
    //sim_click("医学细胞生物学", true)
    //item_layout()

    console.log(fetch())


}
main()