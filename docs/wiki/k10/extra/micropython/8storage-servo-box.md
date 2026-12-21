---
title: "K10 MicroPython SD 卡、文件、base64、舵机与实验盒"
updated: "2026-12-21"
custom: true
---

# K10 MicroPython SD 卡、文件、base64、舵机与实验盒

## SD 卡挂载

```python
from k10_base import smart_sd_mount
import uos

print(smart_sd_mount(verbose=True))
print(uos.listdir('/sd'))
```

也可以直接用 `TF_card`：

```python
from k10_base import TF_card
import uos

t = TF_card()
print(uos.listdir('/sd'))
t.deinit()
```

## 图片转 base64

```python
from unihiker_k10 import base64

s = base64.image_to_base64('test.bmp')
print(s[:30])

u = base64.image_to_data_uri('test.bmp')
print(u[:40])
```

图片文件名会自动补 `/sd/`，所以图片一般放在 TF 卡里。

## 舵机

```python
from machine import Servo

s = Servo(0)
s.write_angle(90)
s.deinit()
```

注意：`machine.Servo` 目前只支持 P0、P1、P19、P20 这几个逻辑引脚。

## 实验盒 k10_box

```python
import k10_box as box

print(box.voice.read())
print(box.knob.read())
print(box.acc.read_x(), box.gyro.read_x())

box.led.red_digital(1)
box.led.red_digital(0)

box.motor.M1_run(1, 150)
box.motor.M1_stop()
```

常用对象：

- `box.voice.read()`：语音模块
- `box.knob.read()`：旋钮
- `box.ir.data()`：红外
- `box.sr04.distance()`：超声波
- `box.buzzer.play(freq)` / `box.buzzer.stop()`
- `box.led.red_digital(state)` 等
- `box.motor.M1_run(dir, speed)` / `M2_run(...)`
- `box.line.get_status_all()`：巡线
- `box.acc.read_x()`：加速度
- `box.gyro.read_x()`：陀螺仪

## 注意

- 实验盒的加速度计在 I2C 地址 `0x6B`，K10 主板上一般没有这个芯片。
- 字库芯片和 SD 卡共用 SPI 引脚，显示中文图片和读写 SD 卡时不要同时乱初始化。
- 用 SD 卡就导入 `smart_sd_mount`，用舵机就导入 `Servo`，按需导入更省资源。
