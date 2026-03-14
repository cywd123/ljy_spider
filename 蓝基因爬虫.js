ver = "1.1.0"

let location = "/sdcard/ljy/水平技能/"  //路径结尾必须有/ 否则会报错

files.create("/sdcard/ljy/");

files.create(location);


function close_ad() {   //关闭开屏广告
    if (id("com.lanjiyin.lanjiyin:id/close").exists()) {
        //console.log("Close AD")
        id("com.lanjiyin.lanjiyin:id/close").findOne().click()
    }
    if (id("com.lanjiyin.lanjiyin:id/tv_close").exists()) {
        //console.log("Close tv_close")
        id("com.lanjiyin.lanjiyin:id/tv_close").findOne().click()
    }
    if (id("com.lanjiyin.lanjiyin:id/home_right_close_img").exists()) {
        //console.log("Close home_right_close_img")
        id("com.lanjiyin.lanjiyin:id/home_right_close_img").findOne().click()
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

function visibleFilter(input) {   //过滤可见控件
    if (input.length == 0) {
        return []
    }
    let ThisPageFilters = input.filter(target => {
        let b = target.bounds();
        let tmp = b.centerX() > 0 && b.centerX() < device.width && b.centerY() > 0 && b.centerY() < device.height

        if (!tmp) {
            return false
        }

        let root = target
        while (root && !root.isScrollable() && root.parent()) {
            root = root.parent();
        }
        return tmp && root.visibleToUser();
    });

    //console.log("原始控件数量：", input.length)
    //console.log("当前页面可见控件数量：", ThisPageFilters.length)
    return ThisPageFilters

}

function ThisPageFilter(input) {   //过滤可见控件
    if (input.length == 0) {
        return []
    }
    let ThisPageFilters = input.filter(target => {
        let b = target.bounds();
        let tmp = b.centerX() > 0 && b.centerX() < device.width

        if (!tmp) {
            return false
        }

        let root = target
        while (root && !root.isScrollable() && root.parent()) {
            root = root.parent();
        }
        return tmp && root.visibleToUser();
    });

    //console.log("原始控件数量：", input.length)
    //console.log("当前页面可见控件数量：", ThisPageFilters.length)
    return ThisPageFilters

}

function read_subject() {   //读取所有题库： 期末考试（西医）、水平测试
    let targets = ThisPageFilter(className("android.widget.TextView").depth("14").id("com.lanjiyin.lanjiyin:id/tv_tab_title").find())
    for (let i = 0; i < targets.length; i++) {
        console.log(targets[i].text())
    }
}

function read_terms() {  //读取所有学期： 大一 大二
    let targets = ThisPageFilter(className("android.widget.TextView").depth("25").id("com.lanjiyin.lanjiyin:id/tv_tab_title").find())

    for (let i = 0; i < targets.length; i++) {

        let b = targets[i].bounds();
        console.log(targets[i].text())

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
            //reset()
            return false
        }
        //console.log(count >= maxTry ? "未找到目标" : "完成");
    }
}

function get_item(fullid, depth = "-1") {    //通用获取题目信息
    let items = [];
    if (depth != "-1") {
        var x = ThisPageFilter(className("android.widget.TextView").id(fullid).depth(depth).find())
    } else {
        var x = ThisPageFilter(className("android.widget.TextView").id(fullid).find())
    }
    if (x.length == 0) {
        return ""
    }
    for (let i = 0; i < x.length; i++) {
        items.push(x[i].text())
    }
    return items.length > 1 ? items : items[0]

}



function getFormattedTimestamp() {   // 获取格式化时间戳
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

function mapping_dict() {   // 题目信息映射字典
    return {
        'numb': {    // 题目编号
            'default': ['com.lanjiyin.lanjiyin:id/tv_progress_current', '-1'],
        },
        'all_numb': {  // 当前单元总题目数
            'default': ['com.lanjiyin.lanjiyin:id/tv_progress_max', '-1'],
        },
        'cls': {   // 课程名称
            'default': ['com.lanjiyin.lanjiyin:id/tv_one_title', '-1'],
        },
        'unit': {   // 单元名称
            'default': ['com.lanjiyin.lanjiyin:id/tv_child_title', '-1'],
        },
        'mode': {   // 题目类型
            'default': ['com.lanjiyin.lanjiyin:id/tv_question_type', '-1'],
        },
        'main_test': { // 主题目 （A3A4）
            'multi_A3A4': ['com.lanjiyin.lanjiyin:id/tv_cailiao', '-1'],
        },
        'test': {   // 题目内容
            'default': ['com.lanjiyin.lanjiyin:id/tv_question_title', '-1'],
        },
        'option': {   // 题目选项
            'default': ['com.lanjiyin.lanjiyin:id/item_tv_content', '-1'],
            'multi_B': ['com.lanjiyin.lanjiyin:id/tv_option', '-1'],
        },
        'answer': {   // 题目答案
            'default': ['com.lanjiyin.lanjiyin:id/tv_answer_name', '-1'],
            'jianda': ['com.lanjiyin.lanjiyin:id/tv_top_explain', '22'],
        },
        'nine_point': {   // 第9版考点还原
            'default': ['com.lanjiyin.lanjiyin:id/tv_restore', '-1'],
        },
        'ten_point': {   // 第10版考点还原
            'default': ['com.lanjiyin.lanjiyin:id/tv_recovery', '-1'],
        },
        'discuss': { // 题目解析
            'default': ['com.lanjiyin.lanjiyin:id/tv_explain', '-1'],
        },
        'last_update': {  // 题目最近更新时间
            'default': ['com.lanjiyin.lanjiyin:id/tv_question_time', '-1'],
        }
    }
}


function query_dict(qtype = "default", key = "default") {   // 查询题目信息映射字典
    return mapping_dict()[key][qtype] ? mapping_dict()[key][qtype] : mapping_dict()[key]['default']
}

function mapping_dict_question(qtype = "default") {   // 题目信息映射字典（根据题目类型）
    switch (qtype) {
        case 'multi_A3A4':
            return ['numb', 'all_numb', 'cls', 'unit', 'mode', 'main_test', 'test', 'option', 'answer', 'nine_point', 'ten_point', 'discuss', 'last_update']
        default:
            return ['numb', 'all_numb', 'cls', 'unit', 'mode', 'test', 'option', 'answer', 'nine_point', 'ten_point', 'discuss', 'last_update']
    }
}

function after_fetch(test, qtype = "default") {   // 拉取题目信息后处理
    var outtest = test;
    switch (qtype) {
        case 'jianda':
            outtest['last_update'] = outtest['last_update'].replace("内容持续校对升级，最近更新时间：", "");
            outtest['numb'] = outtest['numb'].replace(" ", "").split("/")[0];
            outtest['all_numb'] = outtest['all_numb'].replace(" ", "").split("/")[1];
            return outtest;
        default:
            outtest['answer'] = outtest['answer'].match(/[A-Z]/g)?.join('');
            outtest['last_update'] = outtest['last_update'].replace("内容持续校对升级，最近更新时间：", "");
            outtest['numb'] = outtest['numb'].replace(" ", "").split("/")[0];
            outtest['all_numb'] = outtest['all_numb'].replace(" ", "").split("/")[1];
            outtest['nine_point'] = outtest['nine_point'].replace("<img>", "");
            outtest['ten_point'] = outtest['ten_point'].replace("<img>", "");
            return outtest;

    }
}


function fetch_question(qtype = "default") {   // 拉取题目信息
    console.log("正在拉取题目类型：" + qtype);
    let keys = mapping_dict_question(qtype);
    let timestamp = getFormattedTimestamp();
    let test = {};
    test['name'] = timestamp;
    test['version'] = ver;
    for (let key of keys) {
        test[key] = get_item(query_dict(qtype, key)[0], query_dict(qtype, key)[1]);
    }
    return after_fetch(test, qtype);
}

function main_fetch() {    // 拉取题目信息

    // 条件1：带有下拉框且是A3A4题目
    if (id("com.lanjiyin.lanjiyin:id/rl_selection").exists()
        && visibleFilter(id("com.lanjiyin.lanjiyin:id/rl_selection").find()).length > 0
        && id("com.lanjiyin.lanjiyin:id/tv_cailiao").exists()
        && visibleFilter(id("com.lanjiyin.lanjiyin:id/tv_cailiao").find()).length > 0) {
        console.log("带有下拉框的题目 - A3A4题目");
        return fetch_question('multi_A3A4');
    }

    // 条件2：带有下拉框但不是A3A4题目（即B题目）
    if (id("com.lanjiyin.lanjiyin:id/rl_selection").exists()
        && visibleFilter(id("com.lanjiyin.lanjiyin:id/rl_selection").find()).length > 0) {
        console.log("带有下拉框的题目 - B题目");
        return fetch_question('multi_B');
    }

    // 条件3：简答题
    if (ThisPageFilter(id("com.lanjiyin.lanjiyin:id/tv_question_type").find())[0].text() == "简答题") {
        console.log("标题题目类型：简答题");
        return fetch_question('jianda');
    }

    // 默认情况：普通题目
    console.log("普通题目");
    return fetch_question('normal');
}


function hasNullValue(obj) {    // 检查对象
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

function savejson(test) {         //  保存为json文件 到 location
    let name = location + test.name + ".json"
    console.log("保存文件路径：", name)
    record = test
    const jsonData = JSON.stringify(test, null, 2); // 第二个参数用于格式化，2 表示缩进两个空格  
    files.create(name);
    files.write(name, jsonData)
    console.log("\n####保存成功####\n\n\n")
    return (jsonData)
}

function main() {
    //close_ad()
    //read_terms()
    //sim_click("医学细胞生物学", true)
    //item_layout()

    // 检查json需要修改

    for (let i = 1; ; i++) {
        try {
            console.log("开始拉取题目信息")
            let test = main_fetch()

            console.log(test)
            savejson(test)
            // 自动跳转下一章节
            swipe(1000, 1500, 700, 1500, 1);
            sleep(200)
            if (test.numb == test.all_numb || id("com.lanjiyin.lanjiyin:id/dialog_content").exists()) {
                console.log("自动跳转下一章节")
                if (!sim_click("下一章节")) {
                    console.log("点击失败,退出")
                    break
                }
                id("com.lanjiyin.lanjiyin:id/tv_num").findOne()  // 等待章节出现
                console.log("当前章节：" + id("com.lanjiyin.lanjiyin:id/tv_num").findOne().text())
                id("com.lanjiyin.lanjiyin:id/cart_root_layout").findOne().click() // 点击第1个题目
                console.log("已点击第1个题目")
                id(query_dict("default", "test")[0]).findOne()  // 等待题目出现
            } else {
                console.log("下一题")
            }

            console.log("第" + i + "题")

        } catch (error) {
            console.log("第" + i + "题出错")
            console.log(error)
            break
        }

    }

}


main();




