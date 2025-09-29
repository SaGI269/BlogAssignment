import Link from 'next/link'

export default function BlogCard({ blog }) {
  return (
    <div className="border rounded-lg p-4">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p className="text-gray-500">{new Date(blog.createdAt).toLocaleDateString()}</p>
      <p>{blog.description}</p>
      <Link href={`/blog/${blog.slug}`} className="text-blue-500 hover:underline">
        Read more
      </Link>
    </div>
  )
}
