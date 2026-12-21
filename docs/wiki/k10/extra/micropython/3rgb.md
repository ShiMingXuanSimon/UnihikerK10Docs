---
title: "K10 MicroPython RGB 灯与板载灯"
updated: "2026-12-21"
custom: true
---

# K10 MicroPython RGB 灯与板载灯

## 导入 RGB

```python
from unihiker_k10 import rgb
```

## 常用方法

| 方法 | 作用 |
|---|---|
| `rgb.brightness(bright=9)` | 设置亮度，0–9 |
| `rgb.write(num=-1, R=0, G=0, B=0, color=None)` | 写灯，`num=-1` 表示全部 |
| `rgb.clear()` | 清空 |
| `rgb.get_brightness(level)` | 把 0–9 转成 0–255 |
| `rgb.hsv_to_rgb(h, s, v)` | HSV 转 RGB |
| `rgb.interpolate_color(ratio)` | 取过渡颜色 |
| `rgb.shift(shift)` | 灯效移动 |
| `rgb.bargraph(start_led, end_led, color_level, max_level)` | 条形灯效 |
| `rgb.rainbow_cycle(start_led=0, end_led=None, hue_start=0, hue_end=360)` | 彩虹灯效 |
| `rgb.set_board_leds(board_leds)` | 设置板灯数量，只接受 3 或 4 |

## 示例：亮灯和清空

```python
from unihiker_k10 import rgb

rgb.brightness(5)
rgb.write(0, 255, 0, 0)       # 逻辑第 0 颗灯亮红色
rgb.write(-1, color=0x0000FF) # 全部亮蓝色
rgb.clear()
```

## 示例：彩虹灯效

建议显式写 `end_led`，避免默认值带来问题：

```python
from unihiker_k10 import rgb

rgb.rainbow_cycle(0, 2, 0, 360)
```

## 注意

- 逻辑灯号 `0` 和物理灯的顺序可能是反的，上板时先试一颗灯。
- 板灯数量可能是 3 颗或 4 颗，取决于配置文件。
- `rainbow_cycle()` 不写 `end_led` 时可能报错，建议写清楚起止灯号。
- 用 RGB 就只导入 `rgb`，不要导入整个 `unihiker_k10`。
