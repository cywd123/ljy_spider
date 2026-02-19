
function ThisPageFilter(input) {   //过滤可见控件
    if (input.length == 0) {
        return []
    }
    let ThisPageFilters = input.filter(target => {
        let b = target.bounds();
        return b.centerX() > 0 && b.centerX() < device.width;
    });

    console.log("原始控件数量：", input.length)
    console.log("当前页面可见控件数量：", ThisPageFilters.length)
    return ThisPageFilters

}

/**
 * 遍历所有组件并打印其 text 属性
 */
function logAllComponentText() {
    try {
        // 获取屏幕上所有可见的组件
        // className("android.view.View") 匹配所有基础视图组件，可根据需要调整
        const allComponents = ThisPageFilter(className("android.widget.TextView").find())

        // 打印组件总数，方便了解遍历范围
        console.log(`===== 共找到 ${allComponents.length} 个组件 =====`);

        // 遍历每个组件
        allComponents.forEach((component, index) => {
            try {
                // 获取组件的 text 属性，处理 null/undefined 情况
                const componentText = component.text() || "（无文本）";
                
                // 打印索引、文本内容，方便查看
                console.log(`[${index + 1}] ${componentText} ${component.bounds()}`);
            } catch (e) {
                // 个别组件可能获取 text 失败，捕获异常避免脚本中断
                console.log(`[${index + 1}] 获取文本失败：${e.message}`);
            }
        });

        console.log("===== 组件遍历完成 =====");
    } catch (mainError) {
        console.error("遍历组件时发生错误：", mainError.message);
    }
}

// 执行主函数
logAllComponentText();