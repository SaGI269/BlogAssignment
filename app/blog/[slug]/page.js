'use client'

import { useState, useEffect } from 'react'

async function getBlog(slug) {
  const res = await fetch(`/api/blogs/${slug}`)
  if (!res.ok) {
    throw new Error('Failed to fetch blog')
  }
  return res.json()
}

export default function BlogPage({ params }) {
  const [blog, setBlog] = useState(null)

  useEffect(() => {
    getBlog(params.slug).then(setBlog)
  }, [params.slug])

  if (!blog) {
    return <div>Loading...</div>
  }

  return (
    <main className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{blog.title}</h1>
      <p className="text-gray-500">{new Date(blog.createdAt).toLocaleDateString()}</p>
      <div className="mt-4">{blog.content}</div>
    </main>
  )
}
