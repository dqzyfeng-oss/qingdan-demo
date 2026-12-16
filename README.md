# 轻单 · 微任务悬赏（演示版 v0.1）

> **在线地址（永久，可直接发微信）**：https://dqzyfeng-oss.github.io/qingdan-demo/
> 手机浏览器打开 → 分享 →「添加到主屏幕」，就是桌面上的 App 图标（PWA）。
>
> **安卓安装包（APK，直发文件即可）**：
> https://github.com/dqzyfeng-oss/qingdan-demo/releases/download/v0.1.0/qingdan-v0.1.0-debug.apk
> 包名 `com.qingdan.demo` · 版本 0.1.0 · minSdk 26（Android 8+）· targetSdk 34 · 仅 INTERNET 权限 · debug 签名（仅供测试，不能上架）
> 安装：把 APK 发到安卓手机（微信/QQ/网盘）→ 点开 → 允许「安装未知来源应用」→ 安装。首次打开若提示风险，选「仍要安装」。

一个「发悬赏 → 接任务 → 交凭证 → 验收付 → 提现」的微任务平台演示。
**纯前端、零依赖、无后端**：所有数据只存在当前浏览器的 localStorage 里，不涉及真实资金与真实支付。

> 功能结构参考了本机已装的 `众包赚钱`（com.xuanshan.moneyReward）— 但界面、文案、代码均为全新原创实现，
> 没有复制其任何资源，也没有解密或改造其二进制。调研见 `~/workspace/02-逆向分析/mrm/逆向调研报告.md`。

## 启动

双击桌面 **`轻单演示.command`**（会自动开浏览器）。
或手动：

```bash
cd ~/workspace/07-轻单
node server.js          # http://127.0.0.1:3020
```

手机同 Wi-Fi 打开 `http://<电脑局域网IP>:3020` 即可；Safari 里「分享 → 添加到主屏幕」可当 App 用。

## 演示流程（3 分钟）

1. 首页挑一单 → 详情页点「立即报名」→ 去登录（手机号随意 11 位，**验证码固定 123456**）→ 勾选协议 → 确认报名。
2. 「报名」页 →「去提交」→ 上传 1~3 张图（有图片数的单需要图，如「门头招牌核验」；纯问卷单只需写文字）→ 提交审核。
3. 「审核中」标签里点 **模拟通过 / 模拟驳回**（演示版没有真实审核员）：
   - 通过 → 奖金进余额、信用分 +5；
   - 驳回 → 可再「补充提交（1 次）」，也可「申诉」（演示里也各 1 次机会）。
4. 「我的」→ 去提现（余额 ≥ 10 元才可提，T+1，每日 1 次）。
5. 其它：消息、意见反馈、设置（清缓存/退出/注销）、关于、用户协议、企业发布悬赏表单。

## 文件

```
07-轻单/
├── server.js              零依赖静态服务器（端口 3020）
├── build-apk.sh           重新打包 APK：cap sync + gradlew assembleDebug
├── capacitor.config.json  Capacitor 配置（appId com.qingdan.demo / webDir public）
├── dist/轻单-v0.1.0-debug.apk   已打好的安卓测试包（3.9 MB）
├── screenshots/           安卓模拟器（Android 14）实机截图
├── public/                网页本体（也是 APK 里的 WebView 资源）
│   ├── index.html         壳
│   ├── app.js             全部逻辑（路由 + 状态 + 10 条种子任务）
│   ├── styles.css         移动端样式（手机壳 / 卡片 / 底部导航 / 弹层）
│   ├── manifest.webmanifest / icon.svg   PWA 可加到主屏
├── android/               Capacitor 生成的安卓工程（图标/启动页/版本号已改）
└── README.md
```

## 安卓打包（已跑通，可重打）

依赖：JDK 21（`/opt/homebrew/opt/openjdk@21`）、Android SDK（`/opt/homebrew/share/android-commandlinetools`，含 platforms;android-35 / build-tools;35.0.0）。
改完 `public/` 里的网页后，跑一次即可重打：

```bash
cd ~/workspace/07-轻单 && ./build-apk.sh
# 产物：android/app/build/outputs/apk/debug/app-debug.apk
```

要做正式上架包（release）还需：生成自己的 keystore 签名、把 `versionCode` 递增、把 `targetSdk` 升回 35+、补齐隐私政策与备案信息。

## 踩坑记录（这机器上）

- 本机原先没有 Java 运行时：`brew install openjdk@21`，并 `export JAVA_HOME=/opt/homebrew/opt/openjdk@21`。
- SDK 用 `brew install --cask android-commandlinetools`，再由 sdkmanager 装 `platform-tools` / `platforms;android-35` / `build-tools;35.0.0` / `emulator` / `system-images;android-34;default;arm64-v8a`。
- Gradle 与 AGP 要走代理：`JAVA_TOOL_OPTIONS="-Dhttps.proxyHost=127.0.0.1 -Dhttps.proxyPort=7897 ..."`，并在 `android/gradle.properties` 里加 `systemProp.*.proxy*`。
- `sdkmanager` 装 emulator 镜像约 1.6 GB；模拟器用 `-no-window -gpu swiftshader_indirect` 无头启动，`adb forward tcp:9223 localabstract:webview_devtools_remote_<pid>` 可连 WebView 的 CDP 直接跑 JS 验证。
- 图标不能用 `qlmanage` 渲染 SVG（会带白底留白），改用纯 Android VectorDrawable 自适应图标 + `Theme.SplashScreen` 纯色启动页。

数据清空：App 内「我的 → 设置 → 清除缓存」；或在浏览器控制台 `localStorage.removeItem('qingdan_v1')` 后刷新。

## 相对原 app 的改动

| # | 改动 | 说明 |
|---|---|---|
| 1 | 全新品牌/视觉/文案 | 深绿 + 暖米白 + 金棕，不复用原 app 任何资产 |
| 2 | 赏金托管 + 验收即付 | 提现规则明示：满 10 元、T+1、每日 1 次 |
| 3 | 信用分体系 | 通过 +5 / 驳回 −2 / 放弃或过期 −3；60 分以下仅基础单，85 分以上解锁高价单 |
| 4 | 驳回可「补交 1 次 + 申诉 1 次」 | 原 app 只有补交 1 次 |
| 5 | 搜索 + 分类筛选 | 原 app 只有排序 |
| 6 | 隐私最小化 | 不采集 IDFA/IDFV，无埋点、无推送/广告 SDK；图片本地压缩后再存 |
| 7 | 企业发单资质表单 | 强调「仅企业可发布」，需实名与资质 |

## 要真的上线，还差这些（合规清单）

- **主体与资质**：公司主体、ICP 备案；经营性业务需 ICP 许可证；人力资源/劳务类业务需相应许可。
- **资金**：支付通道（微信/支付宝商户）与代付；不得"二清"（无牌照不得代收代付）；提现需按**劳务报酬**代扣代缴个税。
- **法务文本**：《用户协议》《隐私政策》《任务发布规范》，按《个人信息保护法》做告知同意与最小必要采集。
- **平台责任**：发单方实名认证 + 内容审核；禁止刷单炒信、虚假评价、买卖个人信息类任务（《反不正当竞争法》《网络交易监督管理办法》）。
- **风控**：实名认证、反作弊（同设备多账号、批量提交）、资金托管与对账、申诉时效。
- **技术**：把 localStorage 换成真实后端（鉴权 token、对象存储、提现流水、审核流水）；服务器不得明文 HTTP（原 app 开了 `NSAllowsArbitraryLoads`，不要学）。
