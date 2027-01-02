---
title: "K10 MicroPython 麦克风与扬声器"
updated: "2026-12-21"
custom: true
---

# 文档 5：麦克风与扬声器

## 导入麦克风

```python
from unihiker_k10 import mic
```

## 常用录音方法

| 方法 | 作用 |
|---|---|
| `mic.recode_sys(name, time)` | 录音到系统文件系统 |
| `mic.recode_tf(name, time)` | 录音到 TF 卡 `/sd/` |
| `mic.mount_sd_card()` | 挂载 SD 卡 |
| `mic.force_remount_sd()` | 强制重新挂载 |
| `mic.fix_sd_card_state()` | 修复 SD 卡状态 |
| `mic.reinit(...)` | 重新初始化 |
| `mic.deinit()` | 释放 |

## 示例：录音

```python
from unihiker_k10 import mic

mic.recode_sys("rec.wav", 1)
```

`name` 不要留空字符串。录音文件要足够长、里面有声音，回放才听得到；太短或太安静的录音可能听不到。

## 导入扬声器

```python
from unihiker_k10 import speaker
```

## 常用播放方法

| 方法 | 作用 |
|---|---|
| `speaker.reinit()` | 重新初始化 |
| `speaker.play_tone(freq, beat)` | 播放音调 |
| `speaker.play_tone_music(tone_music)` | 播放内置音乐 |
| `speaker.play_sys_music(path)` | 播放系统文件音乐 |
| `speaker.play_tf_music(path)` | 播放 TF 卡音乐 |
| `speaker.play_music(path)` | 播放音乐 |
| `speaker.stop_music()` | 停止音乐 |
| `speaker.deinit()` | 释放 |

注意：实际固件的 `Speaker` 只有 `stop_music()`，没有 `stop_sys_music()` 和 `stop_tf_music()`。不要写这两个方法名。

## 示例：播放声音

```python
from unihiker_k10 import speaker

speaker.reinit()
speaker.play_tone(440, 1000)
speaker.play_tone_music("BIRTHDAY")
speaker.play_sys_music("/voice.wav")
speaker.stop_music()
speaker.deinit()
```

## 实测结论

### 扬声器单独播放

| 操作 | 结果 |
|---|---|
| `speaker.play_tone(440, 1000)` | 能听到 |
| `speaker.play_tone_music("BIRTHDAY")` | 能听到 |
| `speaker.play_sys_music("/voice2.wav")` | 能听到（有效 WAV） |
| `speaker.play_music("/voice2.wav")` | 能听到（有效 WAV） |
| `speaker.play_sys_music("/ref2.wav")` | 听不到（文件只有 19500 字节，录音太短或内容异常） |

### ASR 与音频

- ASR 运行时调用 `mic.recode_sys()` 会报 `OSError(-261, 'ESP_ERR_NOT_FOUND')`。
- 释放 ASR 后麦克风恢复正常。
- ASR 单独运行后，控制台可能出现大量 `OSError: 259`，来自 `k10_base` 的定时器回调。
- 出现 259 刷屏时，先停程序，再硬复位 K10。

### 麦克风与扬声器同时用

同时调用 `mic.recode_sys()` 和 `speaker.play_tone()` 本次不报错，但录音里能不能录到播放的声音没有确认。稳妥做法是分开用。

## 注意

- 播放前通常要先 `speaker.reinit()`。
- 实际固件没有 `stop_sys_music()` / `stop_tf_music()`，停止播放用 `speaker.stop_music()`。
- **ASR 和麦克风不要同时用**。要录音时，先 `asr.free_asr()`，再调用 `mic.recode_sys()`。
- 录音文件要够长、有声音，回放才听得到。
- 出现大量 `OSError: 259` 时，停程序并硬复位 K10。
