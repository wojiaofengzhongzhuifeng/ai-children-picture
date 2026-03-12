'use client';

export default function PracticePage() {
  // //输出100个helloworld
  //   for(let i = 0; i <= 100; i++){
  //     console.log("hello world")
  //   }

  //   //输出100-200
  //   for(let i = 100; i<200; i++){
  //     console.log(i)
  //   }

  // //输出一个包含1-100的数组
  // const arr = []

  // for(let i = 0; i <100; i++){
  //   arr.push(i)
  // }
  // console.log(arr)

  // //定义一个数组，遍历输出它的每一项
  // var arr = [1, 2, 3, 4, 512312312, 6, 7]
  // for (let i = 0; i < arr.length; i++) {
  //   console.log(arr[i])
  // }

  // //输出1-100的所有奇数
  // for(let i =1 ; i <= 100 ;i++ ){
  //   if(i % 2 !== 0){
  //     console.log(i)
  //   }
  // }

  // //定义一个数组， 输出数组中的所有奇数
  // let arr = [1, 2, 3, 4, 5, 677, 8, 94, 12, 3432, 5234, 345]
  // for (let i = 0; i <arr.length; i++){
  //   if(arr[i] % 2 !== 0){
  //     console.log(arr[i])
  //   }
  // }

  // //定义一个数组，找出所有的奇数， 放入到一个新数组中
  // let arr = [2, 3, 5456, 2345, 123, 123, 4536, 23, 412, 35, 4645, 1343213, 1234435]
  // let newArr = []
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] % 2 !== 0 ){
  //     newArr.push(arr[i])
  //   }
  // }
  // console.log(newArr)

  // //1-100求和
  // let num = 0
  // for (let i = 0; i <= 100; i++) {
  //   num += i
  // }
  // console.log(num)

  // //求某个数的阶乘
  // const num = 5
  // let result = 1
  // for (let i = 1; i <= num; i++) {
  //   result = result * i
  // }
  // console.log(result)

  // //数组求和
  // const arr = [12, 2312, 3, 214, 124, 213, 2314]
  // let num = 0
  // for (let i = 0; i < arr.length; i++) {
  //   num += arr[i]
  // }
  // console.log(num)

  // //求数组中奇数的个数
  // const arr = [123, 312, 432, 123, 546, 123, 435]
  // let num = 0
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] % 2 !== 0) {
  //     num += 1
  //   }
  // }
  // console.log(num)

  // //求数组中的奇数和
  // const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  // let num = 0
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] % 2 !== 0) {
  //     num += arr[i]
  //   }
  // }
  // console.log(num)

  // //数组中是否存在某个数， 输出是或者否
  // const arr = [1, 23, 4, 56, 12, 6, 4512, 34, 45, 123,]
  // let isFind = false
  // const num = 56
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] === num) {
  //     isFind = true
  //     break
  //   }
  // }
  // console.log(isFind)

  // //数组中是否存在某个数，如果存在则输出它的下标，如果不存在则输出-1
  // const arr = [1, 123, 34, 456, 675, 234, 2, 3233, 233]
  // const num = 233
  // let target = -1
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] === num) {
  //     target = i
  //     break
  //   }
  // }
  // console.log(target)

  // //找到数组中第一个奇数和最后一个奇数，并求和
  // // 找到数组中第一个奇数和最后一个奇数，并求和
  // const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]
  // let firstOdd: number | null = null
  // let lastOdd: number | null = null

  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] % 2 !== 0) {
  //     if (firstOdd === null) {
  //       firstOdd = arr[i]
  //     }
  //     lastOdd = arr[i]
  //   }
  // }

  // let sum = 0
  // if (firstOdd !== null && lastOdd !== null) {
  //   sum = firstOdd + lastOdd
  // }

  // //输出一个对象的所有键值对
  // let obj: Record<string, number> = {
  //   a: 1,
  //   b: 2,
  //   c: 3
  // }
  // for (let key in obj) {
  //   console.log(key + "=" + obj[key])
  // }

  // //计算对象中字符串属性的数量
  // const obj: Record<string, number> = {
  //   a: 1,
  //   b: 2,
  //   c: 3
  // }
  // let num = 0
  // for (let key in obj) {
  //   if (typeof obj[key] === "string") {
  //     num++
  //   }
  // }
  // console.log(num)

  // //将对象里的数字属性，转成字符串，并且在它前面添加一个￥
  // const obj: Record<string, number | string | number> = {
  //   name: "xxx",
  //   balance: 1923,
  //   takone: 213123
  // }
  // for (let key in obj) {
  //   if (typeof obj[key] === "number") {
  //     obj[key] = "$" + obj[key]
  //   }
  // }
  // console.log(obj)

  type Person = {
    id: number; // 编号（数字类型）
    name: string; // 姓名（字符串类型）
    sex: '男' | '女'; // 性别（限定可选值，更规范）
    age: number; // 年龄（数字类型）
    address: string; // 地址（字符串类型）
    tel: string; // 手机号（字符串类型，避免数字精度丢失）
  };

  const personList: Person[] = [
    {
      id: 1,
      name: '张三',
      sex: '男',
      age: 28,
      address: '北京市朝阳区建国路88号',
      tel: '13800138000',
    },
    {
      id: 2,
      name: '李娜',
      sex: '女',
      age: 25,
      address: '上海市浦东新区张江高科技园区',
      tel: '13912345678',
    },
    {
      id: 3,
      name: '王强',
      sex: '男',
      age: 35,
      address: '广东省深圳市南山区科技园',
      tel: '13789012345',
    },
    {
      id: 4,
      name: '刘芳',
      sex: '女',
      age: 31,
      address: '浙江省杭州市西湖区文三路',
      tel: '13678901234',
    },
    {
      id: 5,
      name: '赵伟',
      sex: '男',
      age: 29,
      address: '四川省成都市锦江区春熙路',
      tel: '13567890123',
    },
  ];
  // //遍历输出学生的姓名
  // for (let key in personList) {
  //   console.log(personList[key].name)
  // }

  // //得到所有女生，新数组
  // let newArr = []
  // for (let key in personList) {
  //   if (personList[key].sex === "女") {
  //     newArr.push(personList[key])
  //   }
  // }
  // console.log(newArr)

  // //得到所哟年龄在25以下的女生，新数组
  // let newArr = []
  // for (let key in personList) {
  //   if (personList[key].sex === "女" && personList[key].age <= 25) {
  //     newArr.push(personList[key])
  //   }
  // }
  // console.log(newArr)

  //得到所有姓李的人
  // let newArr = []
  // for (let i = 0; i < personList.length; i++) {
  //   let a = personList[i]
  //   if (a.name[0] === "李") {
  //     newArr.push(a)
  //   }
  // }
  // console.log(newArr)

  // //得到所有电话号码以1结尾的新数组
  // let newArr = []
  // for (let i = 0; i < personList.length; i++) {
  //   let a = personList[i]
  //   if (a.tel[a.tel.length - 1] === "3") {
  //     newArr.push(a)
  //   }
  // }
  // console.log(newArr)

  // //所有人的姓名组成的数组
  // let newArr = []
  // for (let i = 0; i < personList.length; i++) {
  //   let a = personList[i]
  //   newArr.push(a.name)
  // }
  // console.log(newArr)

  // // //所有女生的姓名和电话号码
  // let newArr = []
  // for (let i = 0; i < personList.length; i++) {
  //   let a = personList[i]
  //   if (a.sex[0] === "女") {
  //     newArr.push({ name: a.name, tel: a.tel })
  //   }
  // }
  // console.log(newArr)

  // //得到所有人的年龄总和
  // let sum = 0
  // for (let i = 0; i < personList.length; i++) {
  //   let arr = personList[i]
  //   sum += arr.age
  // }
  // console.log(sum)

  // //得到所有人的平均年龄
  // let sum = 0
  // let allSum = 0
  // for (let i = 0; i < personList.length; i++) {
  //   let arr = personList[i]
  //   sum += arr.age
  //   allSum = sum / (i + 1)
  // }
  // console.log(allSum)

  // //得到一个对象：{name:["张三","李四",...]，age:[12,14,17,...]}
  // let obj: Record<string, any> = {
  //   name: [],
  //   age: []
  // }
  // for (let i = 0; i < personList.length; i++) {
  //   let arr = personList[i]
  //   obj.name.push(arr.name)
  //   obj.age.push(arr.age)
  // }
  // console.log(obj)

  // //找到id为5的人
  // for(let i = 0; i<personList.length; i++){
  //   let a = personList[i]
  //   if(a.id === 5){
  //     console.log(a)
  //   }

  //得到某个数的阶乘，如果数小于1，则得到0

  // function number(num: number) {
  //   let result = 1
  //   if (num < 1) {
  //     return console.log(result = 0)
  //   }
  //   for (let i = num; i >= 1; i--) {
  //     result = result * i
  //   }
  //   return result
  // }
  // let sum = number(6) * number(6)
  // console.log(sum)

  // //下面代码输出什么？
  // let foo: any = {
  //   n: 0,
  //   k: {
  //     n: 0
  //   },
  // }
  // let bar = foo.k
  // bar.n++
  // bar = {
  //   n: 10
  // }
  // bar = foo
  // bar.n++
  // bar = foo.n
  // bar++
  // console.log(foo.n, foo.k.n)

  //   let person = {
  //     name: "ad",
  //     age: 17,
  //     sayHi: function (){
  //       console.log("我叫" + this.name)
  // }
  // }
  // person.sayHi()

  // // //编写一个求和函数使用箭头函数的写法
  // const num = [1, 2, 3, 4, 5, 6, 7]
  // const newNum = (...args: any[]) => {
  //   return args.reduce((a, b) => a + b, 0)
  // }
  // // console.log(newNum(1, 2, 3))

  // const nums = [1, 23, 4, 5, 6]
  // console.log(newNum(...nums))

  //使用箭头函数完成以下功能
  //得到所有1结尾的手机号的学生

  // const a = personList.filter((stu) => { return stu.tel.endsWith("0") })
  // console.log(a)

  // const name = personList.map(stu => stu.name)
  // console.log(name)

  // const nv = personList.filter(stu => stu.sex === "女").map(stu => (stu.name + stu.tel))
  // console.log(nv)

  //写一个闭包函数以及应用
  // function setTitle(prefix: any) {
  //   const beforTitle = "个人中心"
  //   return function (title: any) {
  //     document.title = `${beforTitle}` + `${prefix}` + `${title}`
  //     console.log(document.title)
  //   }
  // }
  // const setPageTitle = setTitle("我的网站")
  // setPageTitle("首页")

  function out(a: any) {
    let num = a;
    function inner(num: any) {
      console.log(num);
    }
    return inner;
  }
  const b = out(arguments);
  b('123qwewqe');

  return <div>练习</div>;
}
