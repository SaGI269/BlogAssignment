import { NextResponse } from 'next/server'
import clientPromise from '../../../../lib/db'

export async function GET(request, { params }) {
  const client = await clientPromise
  const db = client.db("blog")
  const { slug } = params

  const blog = await db.collection('blogs').findOne({ slug })

  if (!blog) {
    return NextResponse.json({ error: 'Blog not found' }, { status: 404 })
  }

  return NextResponse.json(blog)
}
