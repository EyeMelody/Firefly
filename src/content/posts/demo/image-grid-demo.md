---
title: "图片展示示例"
published: 2026-11-26
updated: 2026-11-27
description: "演示 Firefly 图片网格的列数、宽高比、裁切方式、图注与灯箱，并附上逐张切换的图片选择器。"
image: "https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-1.webp"
coverInPost: false
category: "示例"
tags: ["Markdown", "图片排版"]
lang: "zh-CN"
sourceLink: "https://shirone.mysqil.com/posts/image-grid-demo/"
---

图片网格适合并排展示插画、截图或作品。用 `[grid]` 包住普通 Markdown 图片，点击任意一张即可在灯箱里查看大图。

下面用同一批图片比较桌面、平板和手机上的布局。需要逐张查看时，可以使用文末的图片选择器。

## 最简写法

每张图片单独占一行。说明文字、列表和代码示例可以放在网格外。下面有两张图，桌面上会自动排成两列。

```markdown
[grid]
![色彩明亮的双人横幅插画](./landscape-1.webp)
![黑白高楼之间的俯视场景](./landscape-2.webp)
[/grid]
```

[grid]  
![色彩明亮的双人横幅插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-1.webp)  
![黑白高楼之间的俯视场景](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-2.webp)  
[/grid]

## 参数概览

把参数写在开头的方括号里，例如 `[grid columns="3" aspect="16/9" fit="cover"]`。

| 参数 | 可用值 | 默认行为 |
| --- | --- | --- |
| `columns` | 1 到 6 的整数 | 桌面按图片数量自动排版，最多三列 |
| `aspect` | 两个正数，以 `/` 分隔 | 启用固定比例时回退到 `16/10` |
| `fit` | `cover` 或 `contain` | 启用固定比例时默认 `cover` |

只写 `[grid]` 或只设置列数会沿用 Firefly 原有的图片布局。写入 `aspect` 或 `fit` 后，每个图片框会使用统一比例。

```markdown
[grid columns="3" aspect="16/9" fit="cover"]
![色彩明亮的双人横幅插画](./landscape-1.webp)
![黑白高楼之间的俯视场景](./landscape-2.webp)
![洋红背景下的角色剪影](./landscape-3.webp)
[/grid]
```

[grid columns="3" aspect="16/9" fit="cover"]  
![色彩明亮的双人横幅插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-1.webp)  
![黑白高楼之间的俯视场景](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-2.webp)  
![洋红背景下的角色剪影](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-3.webp)  
[/grid]

## 图注和替代文字

在 Firefly 中，`![描述](图片地址)` 中的描述既是替代文字，也会显示在图下。可以直接在描述里写 `3:4`、`16:9` 等比例。下面用长短不同的描述演示图注换行。

[grid columns="3" aspect="1/1"]  
![浅橙色背景上的棕发猫耳角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/square-1.webp)  
![黑白背景上的灰发猫耳角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/square-2.webp)  
![蓝色背景上的浅灰发猫耳角色，穿着蓝白服装并抬起一只手。这里用较长的图注演示窄列中的换行效果。](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/square-3.webp)  
[/grid]

## 响应式布局和裁切

显式设定列数后，宽屏按指定列数排列。小于 768 像素时最多两列，小于 480 像素时切为一列。`cover` 居中填满图片框，画幅不同时会裁掉边缘。`contain` 会完整保留图片，画幅不同时会在两侧或上下露出图片框的底色。

```markdown
[grid columns="3" aspect="16/9" fit="cover"]
![蓝绿色拱窗前的角色](./default-portrait-1.webp)
![蓝色花丛旁的长幅人物插画](./default-portrait-2.webp)
![城市栏杆前撑伞的角色](./default-portrait-3.webp)
[/grid]

[grid columns="3" aspect="16/9" fit="contain"]
![蓝绿色拱窗前的角色](./default-portrait-1.webp)
![蓝色花丛旁的长幅人物插画](./default-portrait-2.webp)
![城市栏杆前撑伞的角色](./default-portrait-3.webp)
[/grid]
```

### 裁切填满

[grid columns="3" aspect="16/9" fit="cover"]  
![蓝绿色拱窗前的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-1.webp?v=1)  
![蓝色花丛旁的长幅人物插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-2.webp?v=1)  
![城市栏杆前撑伞的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-3.webp?v=1)  
[/grid]

### 完整显示

[grid columns="3" aspect="16/9" fit="contain"]  
![蓝绿色拱窗前的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-1.webp?v=1)  
![蓝色花丛旁的长幅人物插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-2.webp?v=1)  
![城市栏杆前撑伞的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-3.webp?v=1)  
[/grid]

## 固定比例的默认值

只指定填充方式时，图片框使用 16:10。下面用三张竖图观察默认比例和居中裁切。

```markdown
[grid fit="cover"]
![蓝绿色拱窗前的角色](./default-portrait-1.webp)
![蓝色花丛旁的长幅人物插画](./default-portrait-2.webp)
![城市栏杆前撑伞的角色](./default-portrait-3.webp)
[/grid]
```

[grid fit="cover"]  
![蓝绿色拱窗前的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-1.webp?v=1)  
![蓝色花丛旁的长幅人物插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-2.webp?v=1)  
![城市栏杆前撑伞的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-3.webp?v=1)  
[/grid]

## 三列竖图（3:4）

统一的竖幅框适合人物立绘、海报和封面。原图过宽或过高时，框内会截取画面中央。

```markdown
[grid columns="3" aspect="3/4"]
![蓝绿色拱窗前的角色](./default-portrait-1.webp)
![蓝色花丛旁的长幅人物插画](./default-portrait-2.webp)
![城市栏杆前撑伞的角色](./default-portrait-3.webp)
[/grid]
```

[grid columns="3" aspect="3/4"]  
![蓝绿色拱窗前的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-1.webp?v=1)  
![蓝色花丛旁的长幅人物插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-2.webp?v=1)  
![城市栏杆前撑伞的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-3.webp?v=1)  
[/grid]

## 三列横图（16:9）

横幅框适合并排比较场景构图，也适用于接近 16:9 的视频封面。

```markdown
[grid columns="3" aspect="16/9"]
![横向构图一](./feature-landscape-1.webp)
![横向构图二](./feature-landscape-2.webp)
![横向构图三](./feature-landscape-3.webp)
[/grid]
```

[grid columns="3" aspect="16/9"]  
![横向构图一](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/feature-landscape-1.webp)  
![横向构图二](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/feature-landscape-2.webp)  
![横向构图三](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/feature-landscape-3.webp)  
[/grid]

## 两列方图（1:1）

第三张图排到下一行，宽度仍与上方两张相同。

```markdown
[grid columns="2" aspect="1/1"]
![方形预览图一](./mixed-square-1.webp)
![方形预览图二](./mixed-square-2.webp)
![方形预览图三](./mixed-square-3.webp)
[/grid]
```

[grid columns="2" aspect="1/1"]  
![方形预览图一](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/mixed-square-1.webp)  
![方形预览图二](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/mixed-square-2.webp)  
![方形预览图三](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/mixed-square-3.webp)  
[/grid]

## 四列完整显示

三张竖图各占四列网格中的一列。在较宽的 16:9 框里也能看到竖图的上下边缘。

```markdown
[grid columns="4" aspect="16/9" fit="contain"]
![蓝绿色拱窗前的角色](./default-portrait-1.webp)
![蓝色花丛旁的长幅人物插画](./default-portrait-2.webp)
![城市栏杆前撑伞的角色](./default-portrait-3.webp)
[/grid]
```

[grid columns="4" aspect="16/9" fit="contain"]  
![蓝绿色拱窗前的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-1.webp?v=1)  
![蓝色花丛旁的长幅人物插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-2.webp?v=1)  
![城市栏杆前撑伞的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-3.webp?v=1)  
[/grid]

## 单列细节图

单张图占满一列，可以先看整体，再点开灯箱检查细节。

```markdown
[grid columns="1" aspect="16/9"]
![横向构图一](./feature-landscape-1.webp)
[/grid]
```

[grid columns="1" aspect="16/9"]  
![横向构图一](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/feature-landscape-1.webp)  
[/grid]

## 五列里放三张图

指定五列后，三张图仍各占一个列轨道，桌面上右侧两列留空。

```markdown
[grid columns="5" aspect="1/1"]
![方形预览图一](./mixed-square-1.webp)
![方形预览图二](./mixed-square-2.webp)
![方形预览图三](./mixed-square-3.webp)
[/grid]
```

[grid columns="5" aspect="1/1"]  
![方形预览图一](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/mixed-square-1.webp)  
![方形预览图二](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/mixed-square-2.webp)  
![方形预览图三](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/mixed-square-3.webp)  
[/grid]

## 六列混排

前三张是竖幅，后三张是横幅。统一成方形图片框后，可以比较不同画幅的裁切。

```markdown
[grid columns="6" aspect="1/1"]
![蓝绿色拱窗前的角色](./default-portrait-1.webp)
![蓝色花丛旁的长幅人物插画](./default-portrait-2.webp)
![城市栏杆前撑伞的角色](./default-portrait-3.webp)
![横向构图一](./feature-landscape-1.webp)
![横向构图二](./feature-landscape-2.webp)
![横向构图三](./feature-landscape-3.webp)
[/grid]
```

[grid columns="6" aspect="1/1"]  
![蓝绿色拱窗前的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-1.webp?v=1)  
![蓝色花丛旁的长幅人物插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-2.webp?v=1)  
![城市栏杆前撑伞的角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-3.webp?v=1)  
![横向构图一](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/feature-landscape-1.webp)  
![横向构图二](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/feature-landscape-2.webp)  
![横向构图三](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/feature-landscape-3.webp)  
[/grid]

## 四列方图（1:1）

四张角色图在宽屏上并排，便于对照表情、服装和背景配色。

```markdown
[grid columns="4" aspect="1/1"]
![浅橙色背景上的棕发猫耳角色](./square-1.webp)
![黑白背景上的灰发猫耳角色](./square-2.webp)
![蓝色背景上的浅灰发猫耳角色](./square-3.webp)
![粉色背景上的黑发猫耳角色](./square-4.webp)
[/grid]
```

[grid columns="4" aspect="1/1"]  
![浅橙色背景上的棕发猫耳角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/square-1.webp)  
![黑白背景上的灰发猫耳角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/square-2.webp)  
![蓝色背景上的浅灰发猫耳角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/square-3.webp)  
![粉色背景上的黑发猫耳角色](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/square-4.webp)  
[/grid]

## 六列横图（16:9）

六张横图在宽屏排成一行，屏幕变窄后会分行显示。

```markdown
[grid columns="6" aspect="16/9"]
![色彩明亮的双人横幅插画](./landscape-1.webp)
![黑白高楼之间的俯视场景](./landscape-2.webp)
![洋红背景下的角色剪影](./landscape-3.webp)
![横幅插画四](./landscape-4.webp)
![横幅插画五](./landscape-5.webp)
![横幅插画六](./landscape-6.webp)
[/grid]
```

[grid columns="6" aspect="16/9"]  
![色彩明亮的双人横幅插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-1.webp)  
![黑白高楼之间的俯视场景](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-2.webp)  
![洋红背景下的角色剪影](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-3.webp)  
![横幅插画四](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-4.webp)  
![横幅插画五](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-5.webp)  
![横幅插画六](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-6.webp)  
[/grid]

## 两排三列竖图（3:4）

六张竖图填满两行，用来观察跨行的图片框和图注间距。

```markdown
[grid columns="3" aspect="3/4"]
![竖幅插画一](./portrait-1.webp)
![竖幅插画二](./portrait-2.webp)
![竖幅插画三](./portrait-3.webp)
![竖幅插画四](./portrait-4.webp)
![竖幅插画五](./portrait-5.webp)
![竖幅插画六](./portrait-6.webp)
[/grid]
```

[grid columns="3" aspect="3/4"]  
![竖幅插画一](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/portrait-1.webp)  
![竖幅插画二](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/portrait-2.webp)  
![竖幅插画三](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/portrait-3.webp)  
![竖幅插画四](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/portrait-4.webp)  
![竖幅插画五](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/portrait-5.webp)  
![竖幅插画六](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/portrait-6.webp)  
[/grid]

## 边缘细节与灯箱

画面边缘有文字或细节时，裁切可能遮住一部分。点开灯箱即可查看原图，也可以用下一节的完整显示方式。

```markdown
[grid columns="3" aspect="16/9" fit="cover"]
![第一张边缘细节测试图](./critical-1.webp)
![第二张边缘细节测试图](./critical-2.webp)
![第三张边缘细节测试图](./critical-3.webp)
[/grid]
```

[grid columns="3" aspect="16/9" fit="cover"]  
![第一张边缘细节测试图](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/critical-1.webp)  
![第二张边缘细节测试图](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/critical-2.webp)  
![第三张边缘细节测试图](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/critical-3.webp)  
[/grid]

## 特殊画幅的完整显示

超长竖图和超宽横图会以同一个 16:9 框展示。完整显示模式会保留画面边缘，同时留下空白。

```markdown
[grid columns="3" aspect="16/9" fit="contain"]
![超长竖幅插画](./extreme-1.webp)
![黑白城市空间的超宽构图](./extreme-2.webp)
![超宽横幅插画](./extreme-3.webp)
[/grid]
```

[grid columns="3" aspect="16/9" fit="contain"]  
![超长竖幅插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/extreme-1.webp)  
![黑白城市空间的超宽构图](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/extreme-2.webp)  
![超宽横幅插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/extreme-3.webp)  
[/grid]

## 透明背景图片

用单列完整显示检查透明区域和图片边缘。透明区域会透出图片框的主题底色。

```markdown
[grid columns="1" aspect="16/9" fit="contain"]
![透明背景的挥手角色贴图](./transparent-1.webp)
[/grid]
```

[grid columns="1" aspect="16/9" fit="contain"]  
![透明背景的挥手角色贴图](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/transparent-1.webp)  
[/grid]

## 灯箱浏览

点击网格中的图片后，可以在灯箱里放大、旋转、查看缩略图或用方向键翻图。Firefly 正文灯箱按当前文章的图片组织。需要限定在当前图片组时，可以用下面的图片选择器。

## 检查清单

1. 固定比例的网格中，各图片框尺寸一致，图注位于图片下方。
2. 点击图片可以在灯箱中看完整画面，并用键盘浏览。
3. 在「四列完整显示」中，竖图的上下边缘完整可见。
4. 在桌面、平板和手机之间切换宽度，检查五列和六列示例是否按断点重新排列。
5. 切换图片选择器，再点击当前图，确认灯箱从这张图开始。

## 图片选择器

用 `[gallery]` 和 `[/gallery]` 包住 Markdown 图片。正文一次显示一张，可以用箭头、圆点、键盘或手机横滑切图。展示区高度在切换时保持稳定。点当前图会打开该组灯箱，并从当前图片开始。

```markdown
[gallery]
![竖幅插画](./01.webp)
![横幅插画](./02.webp)
![超宽图片](./03.webp)
![透明背景贴图](./04.webp)
[/gallery]
```

[gallery]  
![蓝色花丛旁的长幅人物插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/default-portrait-2.webp?v=1)  
![色彩明亮的双人横幅插画](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/landscape-1.webp)  
![黑白城市空间的超宽构图](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/extreme-2.webp)  
![透明背景的挥手角色贴图](https://r2.eyemelody.top/assets/images/posts/demo/image-grid-demo/transparent-1.webp)  
[/gallery]

图片和示例编排参考 [Shirone 的图片网格示例](https://shirone.mysqil.com/posts/image-grid-demo/)。
