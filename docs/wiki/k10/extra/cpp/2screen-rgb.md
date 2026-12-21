---
title: "屏幕、画布和 RGB 灯"
updated: "2026-12-21"
custom: true
---

# 屏幕、画布和 RGB 灯

## 屏幕和画布常用函数

```cpp
k10.initScreen(screen_dir);
k10.creatCanvas();
k10.setScreenBackground(0x000000);

k10.canvas->canvasText("文字", 行号, 颜色);
k10.canvas->canvasText("文字", x, y, 颜色, 字体, 字数, 自动清屏);
k10.canvas->canvasClear();
k10.canvas->canvasClear(行号);
k10.canvas->updateCanvas();

k10.canvas->canvasPoint(x, y, 颜色);
k10.canvas->canvasSetLineWidth(宽度);
k10.canvas->canvasLine(x1, y1, x2, y2, 颜色);
k10.canvas->canvasCircle(x, y, 半径, 颜色, 背景色, 是否填充);
k10.canvas->canvasRectangle(x, y, 宽, 高, 颜色, 背景色, 是否填充);
k10.canvas->canvasDrawImage(x, y, "S:/图片路径");
```

显示二维码：

```cpp
k10.canvasDrawCode("https://example.com");
k10.clearCode();
```

## 画图示例

```cpp
#include "unihiker_k10.h"

UNIHIKER_K10 k10;
uint8_t screen_dir = 2;

void setup() {
  k10.begin();
  k10.initScreen(screen_dir);
  k10.creatCanvas();
  k10.setScreenBackground(0x000000);

  k10.canvas->canvasText("画图", 1, 0xFFFFFF);
  k10.canvas->canvasRectangle(10, 60, 100, 50, 0xFF0000, 0x0000FF, true);
  k10.canvas->canvasCircle(180, 90, 30, 0x00FF00, 0x000000, false);
  k10.canvas->canvasLine(10, 150, 220, 150, 0xFFFF00);
  k10.canvas->updateCanvas();
}

void loop() {
}
```

## RGB 灯常用函数

```cpp
k10.rgb->brightness(5);        // 亮度 0~9
k10.rgb->write(0, 0xFF0000);   // 指定灯
k10.rgb->write(-1, 0x00FF00);  // 全部灯
k10.rgb->setRangeColor(0, 2, 0x0000FF);
k10.rgb->show();
```

## 小提醒

- 颜色格式是 `0xRRGGBB`，例如红色 `0xFF0000`、绿色 `0x00FF00`、蓝色 `0x0000FF`。
- `write(-1, 颜色)` 表示全部 3 颗灯。
- 库内部对索引 0 和 2 做了互换，实际灯位以上板效果为准。
- 亮度范围是 0~9，不是 0~255。
