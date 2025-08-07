# Electron React TypeScript 应用

这是一个使用 Electron、React、TypeScript 和 Webpack 构建的桌面应用程序。

## 功能特点

- 使用 Electron 构建跨平台桌面应用
- 使用 React 和 TypeScript 构建用户界面
- 使用 Webpack 进行构建和打包

## 开发环境设置

1. 安装依赖：

```bash
yarn 
```

2. 启动开发模式：

```bash
yarn dev
```

3. 构建应用：

```bash
yarn build
```

4. 运行应用：

```bash
yarn start
```

## 项目结构

```
├── src/
│   ├── main/          # Electron 主进程代码
│   ├── renderer/      # React 渲染进程代码
│   └── @types/        # TypeScript 类型定义
├── dist/              # 编译输出目录
├── package.json
├── tsconfig.json
└── webpack.config.js
```

## 技术栈

- Electron
- React
- TypeScript
- Webpack