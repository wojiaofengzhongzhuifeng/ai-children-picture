'use client';

import { useEffect, useState } from 'react';
import { useMyLibraryStore } from './_store';
import { Button } from '@/components/ui/button';
import {
  MyLibraryCreate,
  MyLibraryDelete,
  MyLibraryDownload,
  MyLibraryEdit,
  MyLibraryPageTotal,
  MyLibraryPictureTotal,
  MyLibraryRead,
  MyLibrarySearch,
} from './icon';
import { useRouter } from 'next/navigation';
import { VerticalAlignBottomOutlined } from '@ant-design/icons';
export default function MyLibraryPage() {
  const router = useRouter();
  const { books, setBooks } = useMyLibraryStore();
  const [searchKeyword, setSearchKeyword] = useState(''); // 搜索关键词
  console.log(`books`, books);
  useEffect(() => {
    try {
      const storedBooks = localStorage.getItem('myLibrary');
      if (storedBooks) {
        const parsed = JSON.parse(storedBooks);
        // 确保解析出来的是数组
        if (Array.isArray(parsed)) {
          setBooks(parsed);
        } else {
          // 数据损坏，清除它
          localStorage.removeItem('myLibrary');
          setBooks([]);
        }
      }
    } catch (e) {
      // JSON 解析失败，清除损坏的数据
      localStorage.removeItem('myLibrary');
      setBooks([]);
    }
  }, []);

  //删除功能
  const handleDelete = (book: any) => {
    try {
      const newBooks = books.filter((item: any) => item.id !== book.id);
      setBooks(newBooks);
      localStorage.setItem('myLibrary', JSON.stringify(newBooks));
    } catch (e) {
      console.error('删除绘本失败:', e);
      window.alert('删除绘本失败');
    }
  };

  //编辑功能
  const handleEdit = (book: any) => {
    // 构建 payload，包含绘本的原始数据
    const payload = {
      child_age: book.data.child_age,
      illustration_style:
        book.data.illustration_style || book.data.illustration_style_label,
      themes: book.data.themes,
      story_overview: book.data.story_overview,
      central_idea: book.data.central_idea,
      // 传递已有的场景数据，用于编辑恢复
      scenes: book.data.scenes,
      bookId: book.id, // 传递 bookId 用于更新而不是新建
    };
    const encodedPayload = encodeURIComponent(JSON.stringify(payload));
    router.push(`/show?payload=${encodedPayload}`);
  };

  //搜索功能
  const handleSearch = (search: string) => {
    setSearchKeyword(search);

    try {
      const storedBooks = localStorage.getItem('myLibrary');
      if (!storedBooks) return;

      const allBooks = JSON.parse(storedBooks);

      if (search === '') {
        // 搜索框为空，显示所有绘本
        setBooks(allBooks);
      } else {
        // 搜索过滤
        const filteredBooks = allBooks.filter((book: any) =>
          book.data.central_idea.toLowerCase().includes(search.toLowerCase())
        );
        setBooks(filteredBooks);
      }
    } catch (e) {
      console.error('搜索绘本失败:', e);
    }
  };
  //下载功能
  const handleDownload = (book: any) => {
    console.log('下载');
  };
  //阅读功能
  const handleRead = (book: any) => {
    router.push(`/playbook?bookId=${book.id}`);
  };
  //遍历data生成绘本卡片
  const bookCards = books.map((book: any, index: number) => {
    return (
      <div
        key={book.id || index}
        className="border-2 border-orange-300 rounded-lg p-4 bg-white hover:shadow-xl hover:border-orange-400 transition-all shadow-lg"
      >
        <div className="flex flex-col gap-2 border-b-2 border-orange-100 mb-4 pb-4">
          <div className="w-full h-40 bg-orange-50 rounded-md flex items-center justify-center relative">
            <img
              src={
                book.data.scenes[0]?.imageUrl || '/images/myLibrary/book.png'
              }
              alt="绘本封面"
              className="max-w-full max-h-full object-contain"
            />
            <div className="absolute top-2 right-2 text-white text-sm bg-orange-500 rounded-md px-2 py-1">
              {book.data.scenes.length}页
            </div>
          </div>
          <div className="flex flex-col gap-1 mt-2">
            <div className="text-md font-bold text-orange-600 line-clamp-1">
              {book.data.central_idea}
            </div>
            <div className="text-sm text-orange-500">
              年龄段：{book.data.child_age}
            </div>
            <div className="text-sm text-orange-500">
              风格：{book.data.illustration_style_label}
            </div>
            <div className="text-sm text-orange-500 line-clamp-1">
              主题：{book.data.themes}
            </div>
          </div>
        </div>
        {/* 按钮区 */}
        <div className="flex gap-2 justify-between">
          <Button
            className="flex-1 bg-orange-500 shadow-lg hover:bg-orange-600"
            onClick={() => handleRead(book)}
          >
            <MyLibraryRead />
            阅读
          </Button>
          <Button
            className="flex-1 bg-blue-500 shadow-lg hover:bg-blue-600"
            onClick={() => handleEdit(book)}
          >
            <MyLibraryEdit />
            编辑
          </Button>
          <Button
            className="bg-red-500 shadow-lg hover:bg-red-600 px-3"
            onClick={() => handleDelete(book)}
          >
            <MyLibraryDelete />
          </Button>
        </div>
      </div>
    );
  });

  return (
    <div className="w-3/5 mx-auto mt-10">
      {/* 顶部搜索栏 */}
      <div className="border-4 border-orange-300 rounded-md p-4 shadow-lg mb-8">
        <div className="flex justify-between items-center">
          <div>
            <div className="text-md font-bold text-orange-500 mb-2">
              📚我的绘本图书馆
            </div>
            <div className="text-sm text-orange-500">
              共有{books.length}本绘本
            </div>
          </div>
          <div className="flex gap-2 items-center">
            <div className="relative">
              <span className="absolute left-2 top-1/2 -translate-y-1/2">
                <MyLibrarySearch />
              </span>
              <input
                type="text"
                placeholder="搜索绘本..."
                className="border-2 border-yellow-200 rounded-md p-2 pl-8 shadow-lg"
                onChange={(e) => handleSearch(e.target.value)}
              />
            </div>
            <Button
              className="bg-yellow-100 text-orange-500 shadow-lg"
              onClick={() => handleDownload(books)}
            >
              <VerticalAlignBottomOutlined />
              导出
            </Button>
            <Button
              className="bg-orange-500 shadow-lg"
              onClick={() => router.push('/form')}
            >
              <MyLibraryCreate />
              创建新绘本
            </Button>
          </div>
        </div>
      </div>

      {/* 绘本卡片列表 */}
      {books.length > 0 ? (
        <div className="grid grid-cols-3 gap-4">{bookCards}</div>
      ) : searchKeyword ? (
        <div className="text-center text-orange-500 py-10 border-2 border-orange-200 rounded-md bg-orange-50">
          🔍 暂无符合关键词「{searchKeyword}」的绘本
        </div>
      ) : (
        <div className="text-center text-orange-500 py-10 border-2 border-orange-200 rounded-md bg-orange-50">
          📚 暂无绘本，快去创建第一本吧！
        </div>
      )}

      {/* 状态栏 */}
      <div className="border-4 border-green-300 rounded-md p-4 shadow-lg mt-8 flex justify-around bg-white mb-10">
        <div className="flex flex-col items-center gap-2">
          <MyLibraryPictureTotal />
          <div className="text-lg text-orange-500">{books.length}</div>
          <div className="text-sm text-orange-500">创作总数</div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <MyLibraryPageTotal />
          <div className="text-lg text-blue-500">
            {books.reduce(
              (acc: number, book: any) => acc + book.data.scenes.length,
              0
            )}
          </div>
          <div className="text-sm text-blue-500">总页数</div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <MyLibraryDownload />
          <div className="text-lg text-purple-500">{1}</div>
          <div className="text-sm text-purple-500">导出次数</div>
        </div>
      </div>
    </div>
  );
}
