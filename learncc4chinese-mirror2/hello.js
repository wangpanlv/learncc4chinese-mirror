// 简单的JavaScript程序输出Hello World

// 方法1: 使用console.log在控制台输出
console.log("Hello World!");

// 方法2: 使用document.write在浏览器中输出（如果运行在浏览器环境）
if (typeof document !== 'undefined') {
    document.write("<h1>Hello World!</h1>");
}

// 方法3: 使用alert弹出对话框（浏览器环境）
if (typeof window !== 'undefined' && window.alert) {
    // alert("Hello World!");
}

// 方法4: 创建一个函数来输出
function sayHello() {
    return "Hello World from function!";
}

console.log(sayHello());

// 方法5: 使用ES6模板字符串
const greeting = "Hello";
const target = "World";
console.log(`${greeting} ${target}!`);

// 方法6: 使用数组和join方法
const words = ["Hello", "World", "!"];
console.log(words.join(" "));

