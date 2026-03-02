function ThisPageFilter(input) {   //过滤可见控件
    if (input.length == 0) {
        return []
    }
    let ThisPageFilters = input.filter(target => {
        let b = target.bounds();
        // 精准筛选屏幕内可见控件（X+Y轴判断）
        return b.centerX() > 0 && b.centerX() < device.width 
            && b.centerY() > 0 && b.centerY() < device.height;
    });

    console.log("原始控件数量：", input.length)
    console.log("当前页面可见控件数量：", ThisPageFilters.length)
    return ThisPageFilters
}

/**
 * 获取组件的完整层级路径
 * @param {UiObject} component - 目标控件
 * @returns {string} 完整路径（格式：className.id.className.id...）
 */
function getComponentFullPath(component) {
    try {
        const pathSegments = [];
        let currentNode = component;
        
        // 从当前组件向上遍历所有父节点，直到根节点
        while (currentNode) {
            const cls = currentNode.className() || "未知类名";
            const id = currentNode.id() || ""; // 无ID则为空字符串
            // 拼接当前节点的 "类名.ID" 片段（无ID则仅显示类名）
            const segment = id ? `${cls}.${id}` : cls;
            pathSegments.unshift(segment); // 从头部插入，保证路径从根到当前节点
            
            // 获取父节点，无父节点则终止循环
            currentNode = currentNode.parent();
            if (!currentNode) break;
        }

        // 拼接所有片段为完整路径
        return pathSegments.join(".");
    } catch (e) {
        return `获取路径失败：${e.message}`;
    }
}

/**
 * 遍历所有组件并打印其 text、位置、depth、id、完整层级路径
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
                const componentDepth = component.depth() || "（无层级信息）";
                const componentId = component.id() || "（无ID）";
                const componentFullPath = getComponentFullPath(component); // 获取完整层级路径
                
                // 格式化打印信息，结构清晰
                console.log(`[${index + 1}] 
  文本：${componentText}
  ID：${componentId}
  层级深度：${componentDepth}
  位置：${componentBounds}
  完整层级路径：${componentFullPath}`);
                // 分隔线，方便区分不同组件
                console.log("----------------------------------------");
            } catch (e) {
                // 个别组件获取属性失败时的容错
                console.log(`[${index + 1}] 获取组件信息失败：${e.message}`);
                console.log("----------------------------------------");
            }
        });

        console.log("===== 组件遍历完成 =====");
    } catch (mainError) {
        console.error("遍历组件时发生错误：", mainError.message);
    }
}

// 执行主函数
logAllComponentText();