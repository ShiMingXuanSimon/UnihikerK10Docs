---
title: "K10 MicroPython 屏幕显示 Screen 使用指南"
updated: "2026-12-21"
custom: true
---

# K10 MicroPython 屏幕显示 Screen 使用指南

## 导入屏幕

```python
from unihiker_k10 import screen
```

如果要用 `Screen` 类自己创建对象，也可以：

```python
from k10_base import Screen
```

## 屏幕方向

- `0`、`2`：竖屏，约 240 × 320
- `1`、`3`：横屏，约 320 × 240

## 常用方法

| 方法 | 作用 |
|---|---|
| `screen.init(dir)` | 初始化屏幕，设置方向 |
| `screen.show_bg(color)` | 显示背景色 |
| `screen.clear(line=0, font=None, color=None)` | 清屏 |
| `screen.draw_text(text, line=None, x=0, y=0, font_size=16, color=0x0000FF)` | 画文字 |
| `screen.draw_point(x, y, color)` | 画点 |
| `screen.draw_line(...)` | 画线 |
| `screen.draw_circle(...)` | 画圆 |
| `screen.draw_rect(...)` | 画矩形 |
| `screen.set_width(width)` | 设置线宽 |
| `screen.show_draw()` | 把画布显示到屏幕 |
| `screen.draw_sys_img(image, x=0, y=0)` | 显示图片 |
| `screen.show_tfcardpic(name, x=0, y=0)` | 显示 TF 卡图片 |
| `screen.save(name, resume_preview=True)` | 拍照保存，返回保存路径 |
| `screen.show_camera(camera)` | 预览摄像头 |
| `screen.stop_camera()` | 停止摄像头预览 |
| `screen.show_camera_img(buf)` | 显示一帧摄像头图像 |
| `screen.deinit()` | 释放屏幕 |

## 示例：画文字和图形

```python
from unihiker_k10 import screen

screen.init(0)
screen.show_bg(0x000000)
screen.clear()

screen.draw_text("Hello K10", x=10, y=10, font_size=16, color=0xFFFFFF)
screen.draw_point(20, 60, 0xFF0000)
screen.draw_line(0, 80, 120, 80, 0x00FF00)
screen.show_draw()
```

## 示例：横屏显示长文字

```python
from unihiker_k10 import screen

screen.init(1)
screen.clear()
screen.draw_text(
    "0123456789abcdefghijklmnopqrstuvwxyz0123456789",
    line=0,
    font_size=16
)
screen.show_draw()
```

## 示例：显示图片

```python
from unihiker_k10 import screen

screen.init(0)
ok = screen.draw_sys_img("/test.bmp")
print(ok)

ok = screen.show_tfcardpic("test.bmp")
print(ok)
```

## 示例：拍照保存

拍照保存请用 `screen.save()`，不要用 `Camera.save()`。

```python
from k10_base import Camera
from unihiker_k10 import screen

c = Camera()
c.init()

path = screen.save("shot.bmp")
print(path)

screen.show_tfcardpic("shot.bmp")
```

## 注意

- `font_size` 常用 `12`、`14`、`16`、`24`。
- 中文显示依赖 K10 字体。
- 横屏时文字会自动按宽度换行。
- `Camera.save()` 目前是空实现，保存照片用 `screen.save()`。
