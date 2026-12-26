# 第三只木夹

[拖动对照线](https://xingyunruoshui.github.io/tidepost-arcade/indigo/#change)　·　[看完整动画](preview.mp4)　·　[从架后看](rear.webp)

[![染坊里的双鱼和白鹭](cover.webp)](https://xingyunruoshui.github.io/tidepost-arcade/indigo/)

这是一件 Blender 5.2.4 LTS 制作的动态场景。双鱼与白鹭的印花用原创路径和点纹绘制，材质贴图已嵌入原工程。两块布各有 1,353 个原始顶点，依次保留 Cloth、Subdivision Surface 和 Solidify。架子右边的红风牌用 Hinge 悬挂。仅风场强度有变化曲线，布与风牌的位置来自实际求解。

## 把夹子松开

| 运行方式 | 第 42 帧右布上沿中点下垂 | 第 88 帧右布下沿平均 Y | 第 204 帧右布上沿中点下垂 |
|---|---:|---:|---:|
| [原样](original.json) | 0 mm | 784.839 mm | 0 mm |
| [解除中夹](unclip.json) | 121.176 mm | 843.710 mm | 472.067 mm |
| [关风](calm.json) | 0 mm | −3.377 mm | 0 mm |

第二次只把 Panel.R 的 15、16、17 号点解除固定并移除红夹模型。第三次保留原夹持方式，关闭风场输入。三次都从第 1 帧顺算到第 204 帧。逐帧表在 [wind.js](wind.js)，每行依次是场强、左布顶边下垂、右布顶边下垂、左布下沿平均 Y、右布下沿平均 Y、风牌中心 Y。行下标从 0 计，帧号从 1 计。长度单位毫米。曲线图为便于阅读折算为厘米。

第 42 帧风还没吹起。第 88 帧处在风力波峰。第 163 帧强度降为零，布还会继续摆动。图中读数是同版本本机运行的记录，设备之间可能有轻微浮动。

TidepostLab 借助 AI 独立完成的程序建模、材质和测量。这里仅展示公开样片和观测摘录。
## 换到架子背后

[绕第 148 帧走一圈](https://xingyunruoshui.github.io/tidepost-arcade/indigo/#around)。从[交付原件](https://github.com/XingYunRuoShui/indigo-third-clip/tree/ecbfba0202920ab6c5e35d5bbce8432a58a54a74)重开，逐帧求解到 148，保持原来的两匹布、两根碰撞杆和铰链风牌。隐去院中陈设，临时放入中性地面。每次把正交相机转动 2.5°。144 张实测图按 24 fps 排成 6 秒的[环视片](around.mp4)。可对照[对象清单和相机位置](angles.json)，在脚架两头看斜撑与背杆的位置。

下载原件和本页 [orbit.py](orbit.py) 放到同一目录，从该目录执行以下命令即可在另一个目录得到各个角度。程序不回写原件。默认使用 CPU。

```sh
blender -b --factory-startup --disable-autoexec Indigo.blend --python-exit-code 1 -P orbit.py -- orbit
```

两匹布由本作的褶量曲面和独立 UV 网格建立，双鱼与白鹭的图案分别内嵌。支架围绕上杆、后杆与五处木夹搭建。这里展示的是同一份染坊工程，环视未增加或替换任何支架部件。
