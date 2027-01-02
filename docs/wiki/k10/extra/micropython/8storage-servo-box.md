---
title: "K10 MicroPython SD 卡、文件、base64、舵机与实验盒"
updated: "2026-12-21"
custom: true
---

# 文档 8：SD 卡、文件、base64、舵机与实验盒

## SD 卡挂载

```python
from k10_base import smart_sd_mount
import uos

print(smart_sd_mount())
print(uos.listdir("/sd"))
```

注意：`smart_sd_mount()` 当前固件**不接受 `verbose` 参数**，不要写 `smart_sd_mount(verbose=True)`，否则会报 `TypeError`。

也可以直接用 `TF_card`：

```python
from k10_base import TF_card
import uos

t = TF_card()
print(uos.listdir("/sd"))
t.deinit()
```

## 部分 TF 卡可能挂载失败

有些 TF 卡可能挂载失败。请优先购买官方文档推荐的 TF 卡型号。遇到挂载失败可以试：

1. 换一张官方推荐的 TF 卡。
2. 硬复位 K10 后再试。
3. 先用内部文件系统，不依赖 `/sd`。

<details>
<summary>4G FAT32 卡实测记录（点击展开）</summary>

在一张 4G FAT32 卡上实测：

| 操作 | 结果 |
|---|---|
| `smart_sd_mount()` | 返回 `False` |
| `test_sd_mount_simple()` | 返回 `False`，错误码 16（超时） |
| `machine.SDCard(slot=2, sck=44, mosi=42, miso=41, cs=40, freq=...)` | 能创建对象，但 `uos.mount()` 在 400k/200k/100k/50k 都报 `OSError(16)` |
| 手动 SPI 探测 `CMD0/CMD8/CMD55/ACMD41` | 都能正常回应 |
| `slot=0/1` 传 SPI 引脚 | 报 `ValueError`，因为 0/1 是 SDMMC 槽，不接受 SPI 引脚参数 |

说明：卡和引脚没问题，但当前固件的 SD 驱动和这张卡在挂载阶段不兼容。

</details>

## TF 卡录音和播放

因为本次测试中 SD 卡没有挂载成功，`mic.recode_tf()`、`speaker.play_tf_music()`、`speaker.play_music("/sd/...")` 还没有验证到。等 SD 卡挂载成功后再补测。

## 图片转 base64

```python
from unihiker_k10 import base64

s = base64.image_to_base64("test.bmp")
print(s[:30])

u = base64.image_to_data_uri("test.bmp")
print(u[:40])
```

图片文件名会自动补 `/sd/`，所以图片一般放在 TF 卡里。SD 卡挂载失败时这个功能也用不了。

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
- `smart_sd_mount()` 不要传 `verbose` 参数。
- 部分 TF 卡可能挂载失败，先换官方推荐的卡或先用内部文件系统。
