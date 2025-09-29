'use client'

import { useState, useEffect } from 'react'
import BlogCard from '../components/BlogCard'
import SearchBar from '../components/SearchBar'

async function getBlogs(search = '') {
  const res = await fetch(`/api/blogs?search=${search}`)
  if (!res.ok) {
    throw new Error('Failed to fetch blogs')
  }
  return res.json()
}

export default function Home() {
  const [blogs, setBlogs] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    getBlogs(search).then(setBlogs)
  }, [search])

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">Blog</h1>
      <SearchBar onSearch={setSearch} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {blogs.map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>
    </main>
  )
}