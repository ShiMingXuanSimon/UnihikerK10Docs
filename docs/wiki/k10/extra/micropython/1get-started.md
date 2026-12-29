---
title: "K10 MicroPython 快速入门与导入方式"
updated: "2026-12-29"
custom: true
---

# K10 MicroPython 快速入门与导入方式

> 说明：这不是官方文档，而是根据官方 GitHub 仓库的代码静态分析整理得来的学习资料。不同固件版本可能略有差异，遇到问题时先用 `help('modules')` 查看板上实际有哪些模块。

## 你会学到

- K10 常用模块有哪些
- 为什么不要一次性导入整个 `unihiker_k10`
- 怎么按需导入屏幕、RGB、传感器等对象
- 第一个最小程序

## 重要：不要图省事导入整个库

不推荐这样写：

```python
# 不推荐
import unihiker_k10 as k
```

这样会一次性把灯、喇叭、屏幕、加速度计、RGB、麦克风、温湿度等对象都准备好，还会启动定时器，比较费内存和硬件资源。

推荐“用哪个就导入哪个”：

```python
from unihiker_k10 import screen
from unihiker_k10 import rgb
from unihiker_k10 import temp_humi
```

## 常用模块速查

| 想做什么 | 推荐导入 |
|---|---|
| 屏幕显示 | `from unihiker_k10 import screen` |
| RGB 灯 | `from unihiker_k10 import rgb` |
| 温湿度 | `from unihiker_k10 import temp_humi` |
| 光照 | `from unihiker_k10 import light` |
| 加速度计 | `from unihiker_k10 import acce` |
| 麦克风 | `from unihiker_k10 import mic` |
| 扬声器 | `from unihiker_k10 import speaker` |
| 按键、引脚、Wi-Fi、MQTT、SD 卡 | `from k10_base import ...` |
| 摄像头封装 | `from k10_base import Camera` |
| 实验盒 | `import k10_box as box` |
| BLE 蓝牙 | `from mpython_ble.application import BLEUART, HID` |
| 摄像头 C 模块 | `import camera` |
| AI 识别 | `import ai` |
| 语音识别 | `import asr` |
| 舵机 | `from machine import Servo` |

## 第一个程序：屏幕 + RGB

```python
from unihiker_k10 import screen
from unihiker_k10 import rgb

screen.init(0)
screen.show_bg(0x000000)
screen.clear()
screen.draw_text("你好 K10", x=10, y=10, font_size=16, color=0xFFFFFF)
screen.show_draw()

rgb.brightness(5)
rgb.write(0, 255, 0, 0)
```

## 排错小提示

- 先执行 `help('modules')`，确认模块是否存在。
- 如果 `camera`、`ai`、`asr` 不存在，说明当前固件没有带这些模块。
- 调试时先不要运行 `main.py`，在干净 REPL 里逐段测试。
- 用 `machine.Pin` 时，编号是 ESP32 的 GPIO 号，不是 P0/P1 逻辑口号：K10 上 P0=GPIO1、P1=GPIO2，所以 `machine.Pin(1)` 是 P0、`machine.Pin(2)` 是 P1，`machine.Pin(0)` 不是 P1。外接传感器建议优先用 `k10_base.pin(0/1, PinMode)`，详见 `4sensors.md`。
