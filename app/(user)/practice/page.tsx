import React from 'react';

export default function PracticePage() {
  // 在这里随便写你要练习的 JS/TS 代码
  const numbers = [1, 2, 3, 4, 5];
  const doubled = numbers.map((n) => n * 2);

  const handleClick = () => {
    const sum = numbers.reduce((acc, cur) => acc + cur, 0);
    alert(
      `numbers: ${numbers.join(', ')}\n双倍: ${doubled.join(', ')}\n和: ${sum}`
    );
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">JS 练习页面</h1>
      <p className="mb-2">当前数组：[{numbers.join(', ')}]</p>
      <p className="mb-4">双倍后的数组：[{doubled.join(', ')}]</p>
      <button
        type="button"
        onClick={handleClick}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        点击运行 JS 练习代码
      </button>
    </main>
  );
}
