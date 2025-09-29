import { NextResponse } from 'next/server'
import clientPromise from '../../../lib/db'

export async function GET(request) {
  const client = await clientPromise
  const db = client.db("blog")
  const { searchParams } = new URL(request.url)
  const search = searchParams.get('search') || ''
  const page = parseInt(searchParams.get('page') || '1', 10)
  const limit = parseInt(searchParams.get('limit') || '10', 10)
  const skip = (page - 1) * limit

  const query = search ? { title: { $regex: search, $options: 'i' } } : {}

  const blogs = await db
    .collection('blogs')
    .find(query)
    .skip(skip)
    .limit(limit)
    .toArray()

  return NextResponse.json(blogs)
}
