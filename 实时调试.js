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
            console.log("未找到按钮")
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

function read_subject() {   //读取所有题库： 期末考试（西医）、水平测试
    tmp = []
    let targets = ThisPageFilter(className("android.widget.TextView").depth("14").id("com.lanjiyin.lanjiyin:id/tv_tab_title").find())
    for (let i = 0; i < targets.length; i++) {
        //console.log(targets[i].text())
        tmp.push(targets[i].text())
    }
    return tmp
}

function read_terms() {  //读取所有学期： 大一 大二  
    tmp = []
    let targets = ThisPageFilter(className("android.widget.TextView").depth("25").id("com.lanjiyin.lanjiyin:id/tv_tab_title").find())
    for (let i = 0; i < targets.length; i++) {
        //console.log(targets[i].text())
        tmp.push(targets[i].text())
    }
    return tmp
}

function read_Qtype() {  //读取所有题型： 单选题 多选题 判断题 填空题
    tmp = []
    let targets = ThisPageFilter(className("android.widget.TextView").depth("31").id("com.lanjiyin.lanjiyin:id/tv_tab_title").find())
    for (let i = 0; i < targets.length; i++) {
        //console.log(targets[i].text())
        tmp.push(targets[i].text())
    }
    return tmp
}

read_Qtype()

function init_work_query() {  //初始化工作查询
    work_query = []
    console.log(read_subject(), read_terms(), read_Qtype())
    for (let i = 0; i < read_subject().length; i++) {
        sim_click(read_subject()[i])
        className("android.widget.TextView").depth("25").id("com.lanjiyin.lanjiyin:id/tv_tab_title").findOne()
        for (let j = 0; j < read_terms().length; j++) {
            sim_click(read_terms()[j])
            className("android.widget.TextView").depth("31").id("com.lanjiyin.lanjiyin:id/tv_tab_title").findOne()
            for (let k = 0; k < read_Qtype().length; k++) {
                sim_click(read_Qtype()[k])
                id("com.lanjiyin.lanjiyin:id/tv_title").untilFind()
                work_query.push({
                    "subject": read_subject()[i],
                    "term": read_terms()[j],
                    "Qtype": read_Qtype()[k]
                })
                console.log(work_query[work_query.length - 1])
            }
        }
    }
}

//init_work_query()

/*
//id("com.lanjiyin.lanjiyin:id/item_layout") 显示所有的text
let targets = id("com.lanjiyin.lanjiyin:id/tv_title").untilFind()
console.log(targets.length)
for (let i = 0; i < targets.length; i++) {
    console.log(targets[i].text())
}
//*/

console.log(visibleFilter(id("com.lanjiyin.lanjiyin:id/rl_selection").find()).length)