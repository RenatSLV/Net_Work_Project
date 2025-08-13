// src/App.jsx
import { useEffect, useState } from 'react'
import { getPosts } from './api/post'

function App() {
  const [post, setPosts] = useState([])

  useEffect(() => {
    getPosts()
      .then(res => {
        console.log('Данные от API:', res.data)
        setPosts(res.data)
      })
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">Посты</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {post.map((post) => (
        <div key={post.id} className="bg-white p-4 rounded shadow mb-4">
          {post.image && (
            <img
              src={post.image}
              alt="Изображение поста"
              className="w-full h-48 object-cover rounded mb-3"
            />
          )}
          <p className="text-gray-800 mb-2">{post.content}</p>
          <p className="text-sm text-gray-500">
            Автор: {post.author?.username || 'Неизвестно'}
          </p>
          <p className="text-sm text-gray-400">
            Лайков: {post.likes_count}
          </p>
        </div>
      ))}
      </div>
    </div>
  )
}

export default App;
