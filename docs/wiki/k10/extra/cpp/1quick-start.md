---
title: "行空板 K10 上传模式快速开始"
updated: "2026-12-21"
custom: true
---

# 行空板 K10 上传模式快速开始

> 本系列文档不是 DFRobot 官方 API 文档，而是根据 Mind+ 安装目录和 AppData 中的 K10 上传扩展、板级包和库文件做静态分析整理而成。官方更新后，请以 Mind+ 和官方资料为准。

## 适用环境

- Mind+ 上传模式
- 设备：行空板 K10 / UNIHIKER K10
- K10 上传扩展：`dev-DFRobot-unihikerK10@0.0.11`
- 板级包：`mindplus:esp32s3` `1.0.3`
- K10 库：`unihiker_k10` `1.0.0`

## 第一个程序：屏幕显示 + RGB 灯

```cpp
#include <Arduino.h>
#include "unihiker_k10.h"

UNIHIKER_K10 k10;
uint8_t screen_dir = 2;  // 0°->2, 90°->3, 180°->0, 270°->1

void setup() {
  Serial.begin(115200);

  k10.begin();
  k10.initScreen(screen_dir);
  k10.creatCanvas();

  k10.setScreenBackground(0x000000);
  k10.canvas->canvasText("Hello K10", 1, 0xFFFFFF);
  k10.canvas->updateCanvas();

  k10.rgb->brightness(5);
  k10.rgb->write(-1, 0x00FF00);  // 全部灯变绿
}

void loop() {
}
```

## 必须记住的初始化顺序

```cpp
k10.begin();
k10.initScreen(screen_dir);
k10.creatCanvas();
```

注意拼写是 `creatCanvas()`，不是 `createCanvas()`。

## 屏幕方向对应关系

| 屏幕方向 | `screen_dir` |
|---|---:|
| 0° | 2 |
| 90° | 3 |
| 180° | 0 |
| 270° | 1 |

## 小提醒

- 屏幕文字先写到缓存，调用 `k10.canvas->updateCanvas()` 才会刷新显示。
- `k10.canvas`、`k10.rgb`、`k10.buttonA` 都是指针成员，写法是 `k10.canvas->...`。
- 只拖“初始化屏幕方向”积木时，可能不会自动补全 `k10` 对象和 `k10.begin()`，建议用完整模板。
