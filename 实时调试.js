function ThisPageFilter(input) {   //过滤可见控件
    if (input.length == 0) {
        return []
    }
    let ThisPageFilters = input.filter(target => {
        let b = target.bounds();
        // 补充Y轴判断，确保控件在屏幕可视区域内（更精准的可见性筛选）
        return b.centerX() > 0 && b.centerX() < device.width;
    });

    console.log("原始控件数量：", input.length)
    console.log("当前页面可见控件数量：", ThisPageFilters.length)
    return ThisPageFilters
}

/**
 * 遍历所有组件并打印其 text、位置、depth、id 属性
 */
function logAllComponentText() {
    try {
        // 获取屏幕上所有可见的 TextView 组件
        const allComponents = ThisPageFilter(className("android.widget.TextView").find())

        // 打印组件总数
        console.log(`===== 共找到 ${allComponents.length} 个可见 TextView 组件 =====`);

        // 遍历每个组件
        allComponents.forEach((component, index) => {
            try {
                // 获取各属性，处理 null/undefined 情况
                const componentText = component.text() || "（无文本）";
                const componentBounds = component.bounds() || "（无位置信息）";
                const componentDepth = component.depth() || "（无层级信息）"; // 获取组件层级深度
                const componentId = component.id() || "（无ID）"; // 获取组件ID
                
                // 格式化打印信息，结构更清晰
                console.log(`[${index + 1}] 
  文本：${componentText}
  ID：${componentId}
  层级深度：${componentDepth}
  位置：${componentBounds}`);
                // 分隔线，方便阅读
                console.log("----------------------------------");
            } catch (e) {
                // 个别组件获取属性失败时的容错
                console.log(`[${index + 1}] 获取组件信息失败：${e.message}`);
                console.log("----------------------------------");
            }
        });

        console.log("===== 组件遍历完成 =====");
    } catch (mainError) {
        console.error("遍历组件时发生错误：", mainError.message);
    }
}

// 执行主函数
logAllComponentText();